package repository

import (
	"context"

	"github.com/clubup/backend/internal/models"
	"github.com/jackc/pgx/v5/pgxpool"
)

type FeedRepo struct {
	db *pgxpool.Pool
}

func NewFeedRepo(db *pgxpool.Pool) *FeedRepo {
	return &FeedRepo{db: db}
}

// GetFeed returns entries from users that userID follows, newest first.
func (r *FeedRepo) GetFeed(ctx context.Context, userID string, limit, offset int) ([]models.FeedItem, error) {
	rows, err := r.db.Query(ctx, `
		select
		  e.id, e.user_id, e.course_id, e.course_name, e.course_location,
		  e.rating, e.notes, e.vibes, e.played_at, e.score,
		  e.list_position, e.photo_url, e.created_at, e.updated_at,
		  p.id, p.username, p.display_name, p.avatar_url,
		  p.bio, p.home_course, p.handicap, p.created_at, p.updated_at
		from entries e
		join profiles p on p.id = e.user_id
		where e.user_id in (
		  select following_id from follows where follower_id = $1
		)
		order by e.created_at desc
		limit $2 offset $3`,
		userID, limit, offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var items []models.FeedItem
	for rows.Next() {
		var fi models.FeedItem
		e := &fi.Entry
		p := &fi.User

		if err := rows.Scan(
			&e.ID, &e.UserID, &e.CourseID, &e.CourseName, &e.CourseLocation,
			&e.Rating, &e.Notes, &e.Vibes, &e.PlayedAt, &e.Score,
			&e.ListPosition, &e.PhotoURL, &e.CreatedAt, &e.UpdatedAt,
			&p.ID, &p.Username, &p.DisplayName, &p.AvatarURL,
			&p.Bio, &p.HomeCourse, &p.Handicap, &p.CreatedAt, &p.UpdatedAt,
		); err != nil {
			return nil, err
		}
		if e.Vibes == nil {
			e.Vibes = []string{}
		}
		items = append(items, fi)
	}
	return items, rows.Err()
}

// TasteCompatibility computes a simple compatibility score between two users
// based on their overlapping course ratings.
func (r *FeedRepo) TasteCompatibility(ctx context.Context, userA, userB string) (*models.TasteCompatibility, error) {
	// Find courses rated by both users and compute correlation of ratings.
	rows, err := r.db.Query(ctx, `
		select
		  a.id, a.user_id, a.course_id, a.course_name, a.course_location,
		  a.rating, a.notes, a.vibes, a.played_at, a.score,
		  a.list_position, a.photo_url, a.created_at, a.updated_at,
		  a.rating as rating_a, b.rating as rating_b
		from entries a
		join entries b on b.course_id = a.course_id and b.user_id = $2
		where a.user_id = $1`, userA, userB)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var shared []models.Entry
	var sumDiff float64
	count := 0

	for rows.Next() {
		var e models.Entry
		var ratingA, ratingB float64
		if err := rows.Scan(
			&e.ID, &e.UserID, &e.CourseID, &e.CourseName, &e.CourseLocation,
			&e.Rating, &e.Notes, &e.Vibes, &e.PlayedAt, &e.Score,
			&e.ListPosition, &e.PhotoURL, &e.CreatedAt, &e.UpdatedAt,
			&ratingA, &ratingB,
		); err != nil {
			return nil, err
		}
		if e.Vibes == nil {
			e.Vibes = []string{}
		}
		shared = append(shared, e)
		diff := ratingA - ratingB
		if diff < 0 {
			diff = -diff
		}
		sumDiff += diff
		count++
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}

	// Score: start at 100, subtract average absolute difference * 10
	score := 0.0
	if count > 0 {
		avgDiff := sumDiff / float64(count)
		score = 100 - (avgDiff * 10)
		if score < 0 {
			score = 0
		}
	}

	return &models.TasteCompatibility{
		UserID:     userB,
		Score:      score,
		SharedList: shared,
	}, nil
}
