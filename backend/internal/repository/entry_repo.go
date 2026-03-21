package repository

import (
	"context"
	"errors"
	"fmt"

	"github.com/clubup/backend/internal/models"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type EntryRepo struct {
	db *pgxpool.Pool
}

func NewEntryRepo(db *pgxpool.Pool) *EntryRepo {
	return &EntryRepo{db: db}
}

func (r *EntryRepo) GetByID(ctx context.Context, id string) (*models.Entry, error) {
	row := r.db.QueryRow(ctx, `
		select id, user_id, course_id, course_name, course_location,
		       rating, notes, vibes, played_at, score, list_position, photo_url, created_at, updated_at
		from entries where id = $1`, id)

	e, err := scanEntry(row)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("get entry by id: %w", err)
	}
	return e, nil
}

func (r *EntryRepo) GetByUser(ctx context.Context, userID string) ([]models.Entry, error) {
	rows, err := r.db.Query(ctx, `
		select id, user_id, course_id, course_name, course_location,
		       rating, notes, vibes, played_at, score, list_position, photo_url, created_at, updated_at
		from entries
		where user_id = $1
		order by coalesce(list_position, 999999), created_at desc`, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return collectEntries(rows)
}

func (r *EntryRepo) GetByCourse(ctx context.Context, courseID string) ([]models.Entry, error) {
	rows, err := r.db.Query(ctx, `
		select id, user_id, course_id, course_name, course_location,
		       rating, notes, vibes, played_at, score, list_position, photo_url, created_at, updated_at
		from entries
		where course_id = $1
		order by created_at desc`, courseID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	return collectEntries(rows)
}

func (r *EntryRepo) Create(ctx context.Context, userID string, req models.CreateEntryRequest) (*models.Entry, error) {
	row := r.db.QueryRow(ctx, `
		insert into entries
		  (user_id, course_id, course_name, course_location, rating, notes, vibes, played_at, score, photo_url)
		values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
		returning id, user_id, course_id, course_name, course_location,
		          rating, notes, vibes, played_at, score, list_position, photo_url, created_at, updated_at`,
		userID, req.CourseID, req.CourseName, req.CourseLocation,
		req.Rating, req.Notes, req.Vibes, req.PlayedAt, req.Score, req.PhotoURL)

	return scanEntry(row)
}

func (r *EntryRepo) Update(ctx context.Context, id string, req models.UpdateEntryRequest) (*models.Entry, error) {
	row := r.db.QueryRow(ctx, `
		update entries set
		  rating    = coalesce($2, rating),
		  notes     = coalesce($3, notes),
		  vibes     = coalesce($4, vibes),
		  played_at = coalesce($5, played_at),
		  score     = coalesce($6, score),
		  photo_url = coalesce($7, photo_url)
		where id = $1
		returning id, user_id, course_id, course_name, course_location,
		          rating, notes, vibes, played_at, score, list_position, photo_url, created_at, updated_at`,
		id, req.Rating, req.Notes, req.Vibes, req.PlayedAt, req.Score, req.PhotoURL)

	return scanEntry(row)
}

func (r *EntryRepo) Delete(ctx context.Context, id string) error {
	_, err := r.db.Exec(ctx, `delete from entries where id = $1`, id)
	return err
}

// Reorder sets list_position for each entry ID in the given order.
func (r *EntryRepo) Reorder(ctx context.Context, userID string, entryIDs []string) error {
	tx, err := r.db.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)

	for i, id := range entryIDs {
		_, err := tx.Exec(ctx,
			`update entries set list_position=$1 where id=$2 and user_id=$3`,
			i+1, id, userID)
		if err != nil {
			return err
		}
	}

	return tx.Commit(ctx)
}

// AvgRatingForCourse returns the average rating and count for a course.
func (r *EntryRepo) AvgRatingForCourse(ctx context.Context, courseID string) (avg float64, count int, err error) {
	err = r.db.QueryRow(ctx,
		`select coalesce(avg(rating), 0), count(*) from entries where course_id = $1`, courseID).
		Scan(&avg, &count)
	return
}

// ─────────────────────────────────────────────
// helpers
// ─────────────────────────────────────────────

func scanEntry(row pgx.Row) (*models.Entry, error) {
	e := &models.Entry{}
	err := row.Scan(
		&e.ID, &e.UserID, &e.CourseID, &e.CourseName, &e.CourseLocation,
		&e.Rating, &e.Notes, &e.Vibes, &e.PlayedAt, &e.Score,
		&e.ListPosition, &e.PhotoURL, &e.CreatedAt, &e.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}
	if e.Vibes == nil {
		e.Vibes = []string{}
	}
	return e, nil
}

func collectEntries(rows pgx.Rows) ([]models.Entry, error) {
	var entries []models.Entry
	for rows.Next() {
		e := models.Entry{}
		if err := rows.Scan(
			&e.ID, &e.UserID, &e.CourseID, &e.CourseName, &e.CourseLocation,
			&e.Rating, &e.Notes, &e.Vibes, &e.PlayedAt, &e.Score,
			&e.ListPosition, &e.PhotoURL, &e.CreatedAt, &e.UpdatedAt,
		); err != nil {
			return nil, err
		}
		if e.Vibes == nil {
			e.Vibes = []string{}
		}
		entries = append(entries, e)
	}
	return entries, rows.Err()
}
