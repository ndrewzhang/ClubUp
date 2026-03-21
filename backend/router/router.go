package router

import (
	"net/http"

	"github.com/clubup/backend/internal/handlers"
	"github.com/clubup/backend/internal/middleware"
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

type Deps struct {
	SupabaseURL        string
	SupabaseServiceKey string
	Courses            *handlers.CourseHandler
	Users              *handlers.UserHandler
	Entries            *handlers.EntryHandler
	Feed               *handlers.FeedHandler
}

func New(d Deps) *gin.Engine {
	r := gin.Default()

	// CORS — allow all origins in dev; tighten for production
	r.Use(cors.New(cors.Config{
		AllowAllOrigins:  true,
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: false,
	}))

	// Health check (public)
	r.GET("/api/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})

	api := r.Group("/api")

	// ── Public ─────────────────────────────────────────────
	api.GET("/courses/search", d.Courses.Search)
	api.GET("/courses/:id", d.Courses.GetCourse)
	api.GET("/courses/:id/entries", d.Courses.GetCourseEntries)
	api.GET("/users/search", d.Users.Search)
	api.GET("/users/:id", d.Users.GetUser)
	api.GET("/users/:id/entries", d.Users.GetUserEntries)
	api.GET("/users/:id/followers", d.Users.GetFollowers)
	api.GET("/users/:id/following", d.Users.GetFollowing)

	// ── Authenticated ───────────────────────────────────────
	auth := api.Group("/", middleware.RequireAuth(d.SupabaseURL, d.SupabaseServiceKey))

	// Current user profile
	auth.GET("/users/me", d.Users.GetMe)
	auth.POST("/users/me", d.Users.CreateMe)
	auth.PUT("/users/me", d.Users.UpdateMe)

	// Social
	auth.POST("/users/:id/follow", d.Users.Follow)
	auth.DELETE("/users/:id/follow", d.Users.Unfollow)
	auth.GET("/users/:id/compatibility", d.Users.Compatibility)

	// My entries (list)
	auth.GET("/entries", d.Entries.List)
	auth.POST("/entries", d.Entries.Create)
	auth.PUT("/entries/reorder", d.Entries.Reorder)
	auth.PUT("/entries/:id", d.Entries.Update)
	auth.DELETE("/entries/:id", d.Entries.Delete)

	// Feed
	auth.GET("/feed", d.Feed.GetFeed)

	return r
}
