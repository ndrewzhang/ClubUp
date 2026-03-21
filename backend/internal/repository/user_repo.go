package repository

import (
	"context"
	"errors"
	"fmt"

	"github.com/clubup/backend/internal/models"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type UserRepo struct {
	db *pgxpool.Pool
}

func NewUserRepo(db *pgxpool.Pool) *UserRepo {
	return &UserRepo{db: db}
}

func (r *UserRepo) GetByID(ctx context.Context, id string) (*models.Profile, error) {
	row := r.db.QueryRow(ctx, `
		select id, username, display_name, avatar_url, bio, home_course, handicap, created_at, updated_at
		from profiles where id = $1`, id)

	p, err := scanProfile(row)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("get profile by id: %w", err)
	}
	return p, nil
}

func (r *UserRepo) GetByUsername(ctx context.Context, username string) (*models.Profile, error) {
	row := r.db.QueryRow(ctx, `
		select id, username, display_name, avatar_url, bio, home_course, handicap, created_at, updated_at
		from profiles where username = $1`, username)

	p, err := scanProfile(row)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("get profile by username: %w", err)
	}
	return p, nil
}

func (r *UserRepo) Create(ctx context.Context, id, username string) (*models.Profile, error) {
	row := r.db.QueryRow(ctx, `
		insert into profiles (id, username)
		values ($1, $2)
		on conflict (id) do update set username = excluded.username
		returning id, username, display_name, avatar_url, bio, home_course, handicap, created_at, updated_at`,
		id, username)

	return scanProfile(row)
}

func (r *UserRepo) Update(ctx context.Context, id string, req models.UpdateProfileRequest) (*models.Profile, error) {
	row := r.db.QueryRow(ctx, `
		update profiles set
		  display_name = coalesce($2, display_name),
		  avatar_url   = coalesce($3, avatar_url),
		  bio          = coalesce($4, bio),
		  home_course  = coalesce($5, home_course),
		  handicap     = coalesce($6, handicap)
		where id = $1
		returning id, username, display_name, avatar_url, bio, home_course, handicap, created_at, updated_at`,
		id, req.DisplayName, req.AvatarURL, req.Bio, req.HomeCourse, req.Handicap)

	return scanProfile(row)
}

func (r *UserRepo) GetStats(ctx context.Context, id string) (followers, following, entries int, err error) {
	err = r.db.QueryRow(ctx,
		`select count(*) from follows where following_id = $1`, id).Scan(&followers)
	if err != nil {
		return
	}
	err = r.db.QueryRow(ctx,
		`select count(*) from follows where follower_id = $1`, id).Scan(&following)
	if err != nil {
		return
	}
	err = r.db.QueryRow(ctx,
		`select count(*) from entries where user_id = $1`, id).Scan(&entries)
	return
}

func (r *UserRepo) IsFollowing(ctx context.Context, followerID, followingID string) (bool, error) {
	var exists bool
	err := r.db.QueryRow(ctx,
		`select exists(select 1 from follows where follower_id=$1 and following_id=$2)`,
		followerID, followingID).Scan(&exists)
	return exists, err
}

func (r *UserRepo) Follow(ctx context.Context, followerID, followingID string) error {
	_, err := r.db.Exec(ctx,
		`insert into follows (follower_id, following_id) values ($1, $2) on conflict do nothing`,
		followerID, followingID)
	return err
}

func (r *UserRepo) Unfollow(ctx context.Context, followerID, followingID string) error {
	_, err := r.db.Exec(ctx,
		`delete from follows where follower_id=$1 and following_id=$2`,
		followerID, followingID)
	return err
}

func (r *UserRepo) GetFollowers(ctx context.Context, userID string) ([]models.Profile, error) {
	rows, err := r.db.Query(ctx, `
		select p.id, p.username, p.display_name, p.avatar_url, p.bio, p.home_course, p.handicap, p.created_at, p.updated_at
		from follows f
		join profiles p on p.id = f.follower_id
		where f.following_id = $1
		order by f.created_at desc`, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return collectProfiles(rows)
}

func (r *UserRepo) GetFollowing(ctx context.Context, userID string) ([]models.Profile, error) {
	rows, err := r.db.Query(ctx, `
		select p.id, p.username, p.display_name, p.avatar_url, p.bio, p.home_course, p.handicap, p.created_at, p.updated_at
		from follows f
		join profiles p on p.id = f.following_id
		where f.follower_id = $1
		order by f.created_at desc`, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return collectProfiles(rows)
}

func (r *UserRepo) SearchByUsername(ctx context.Context, query string, limit int) ([]models.Profile, error) {
	rows, err := r.db.Query(ctx, `
		select id, username, display_name, avatar_url, bio, home_course, handicap, created_at, updated_at
		from profiles
		where username ilike $1
		order by username
		limit $2`, "%"+query+"%", limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return collectProfiles(rows)
}

// ─────────────────────────────────────────────
// helpers
// ─────────────────────────────────────────────

func scanProfile(row pgx.Row) (*models.Profile, error) {
	p := &models.Profile{}
	err := row.Scan(
		&p.ID, &p.Username, &p.DisplayName, &p.AvatarURL,
		&p.Bio, &p.HomeCourse, &p.Handicap, &p.CreatedAt, &p.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}
	return p, nil
}

func collectProfiles(rows pgx.Rows) ([]models.Profile, error) {
	var profiles []models.Profile
	for rows.Next() {
		p := models.Profile{}
		if err := rows.Scan(
			&p.ID, &p.Username, &p.DisplayName, &p.AvatarURL,
			&p.Bio, &p.HomeCourse, &p.Handicap, &p.CreatedAt, &p.UpdatedAt,
		); err != nil {
			return nil, err
		}
		profiles = append(profiles, p)
	}
	return profiles, rows.Err()
}
