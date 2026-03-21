package models

import "time"

// ─────────────────────────────────────────────
// Profile
// ─────────────────────────────────────────────

type Profile struct {
	ID          string    `json:"id"`
	Username    string    `json:"username"`
	DisplayName *string   `json:"display_name,omitempty"`
	AvatarURL   *string   `json:"avatar_url,omitempty"`
	Bio         *string   `json:"bio,omitempty"`
	HomeCourse  *string   `json:"home_course,omitempty"`
	Handicap    *float64  `json:"handicap,omitempty"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`

	// Populated on demand
	FollowersCount int  `json:"followers_count,omitempty"`
	FollowingCount int  `json:"following_count,omitempty"`
	EntriesCount   int  `json:"entries_count,omitempty"`
	IsFollowing    bool `json:"is_following,omitempty"`
}

type UpdateProfileRequest struct {
	DisplayName *string  `json:"display_name"`
	AvatarURL   *string  `json:"avatar_url"`
	Bio         *string  `json:"bio"`
	HomeCourse  *string  `json:"home_course"`
	Handicap    *float64 `json:"handicap"`
}

// ─────────────────────────────────────────────
// Entry (logged round)
// ─────────────────────────────────────────────

type Entry struct {
	ID             string    `json:"id"`
	UserID         string    `json:"user_id"`
	CourseID       string    `json:"course_id"`
	CourseName     string    `json:"course_name"`
	CourseLocation *string   `json:"course_location,omitempty"`
	Rating         float64   `json:"rating"`
	Notes          *string   `json:"notes,omitempty"`
	Vibes          []string  `json:"vibes"`
	PlayedAt       *string   `json:"played_at,omitempty"` // ISO date "2024-06-15"
	Score          *int      `json:"score,omitempty"`
	ListPosition   *int      `json:"list_position,omitempty"`
	PhotoURL       *string   `json:"photo_url,omitempty"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`

	// Populated on demand
	User *Profile `json:"user,omitempty"`
}

type CreateEntryRequest struct {
	CourseID       string   `json:"course_id" binding:"required"`
	CourseName     string   `json:"course_name" binding:"required"`
	CourseLocation *string  `json:"course_location"`
	Rating         float64  `json:"rating" binding:"required,min=0,max=10"`
	Notes          *string  `json:"notes"`
	Vibes          []string `json:"vibes"`
	PlayedAt       *string  `json:"played_at"`
	Score          *int     `json:"score"`
	PhotoURL       *string  `json:"photo_url"`
}

type UpdateEntryRequest struct {
	Rating   *float64 `json:"rating"`
	Notes    *string  `json:"notes"`
	Vibes    []string `json:"vibes"`
	PlayedAt *string  `json:"played_at"`
	Score    *int     `json:"score"`
	PhotoURL *string  `json:"photo_url"`
}

type ReorderEntriesRequest struct {
	// Ordered list of entry IDs; positions assigned 1..n
	EntryIDs []string `json:"entry_ids" binding:"required"`
}

// ─────────────────────────────────────────────
// Golf Course (from GolfCourseAPI)
// ─────────────────────────────────────────────

type Course struct {
	ID        string   `json:"id"`
	Name      string   `json:"club_name"`
	Location  string   `json:"location"`
	City      string   `json:"city"`
	State     string   `json:"state"`
	Country   string   `json:"country"`
	Holes     int      `json:"num_holes"`
	Par       int      `json:"par"`
	YearBuilt *int     `json:"year_built,omitempty"`
	Designers []string `json:"designers,omitempty"`
	Tees      []Tee    `json:"tees,omitempty"`

	// Aggregated from entries
	AvgRating    *float64 `json:"avg_rating,omitempty"`
	RatingsCount int      `json:"ratings_count,omitempty"`
}

type Tee struct {
	Name   string  `json:"name"`
	Yards  int     `json:"yards"`
	Rating float64 `json:"rating"`
	Slope  int     `json:"slope"`
}

type CourseSearchResult struct {
	Courses []Course `json:"courses"`
	Total   int      `json:"total"`
}

// ─────────────────────────────────────────────
// Feed
// ─────────────────────────────────────────────

type FeedItem struct {
	Entry Entry   `json:"entry"`
	User  Profile `json:"user"`
}

// ─────────────────────────────────────────────
// TasteCompatibility
// ─────────────────────────────────────────────

type TasteCompatibility struct {
	UserID     string  `json:"user_id"`
	Score      float64 `json:"score"`       // 0–100
	SharedList []Entry `json:"shared_list"` // courses both have rated
}

// ─────────────────────────────────────────────
// Generic responses
// ─────────────────────────────────────────────

type MessageResponse struct {
	Message string `json:"message"`
}

type ErrorResponse struct {
	Error string `json:"error"`
}
