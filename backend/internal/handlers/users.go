package handlers

import (
	"net/http"

	"github.com/clubup/backend/internal/middleware"
	"github.com/clubup/backend/internal/models"
	"github.com/clubup/backend/internal/repository"
	"github.com/gin-gonic/gin"
)

type UserHandler struct {
	userRepo  *repository.UserRepo
	entryRepo *repository.EntryRepo
	feedRepo  *repository.FeedRepo
}

func NewUserHandler(userRepo *repository.UserRepo, entryRepo *repository.EntryRepo, feedRepo *repository.FeedRepo) *UserHandler {
	return &UserHandler{userRepo: userRepo, entryRepo: entryRepo, feedRepo: feedRepo}
}

// GET /api/users/me
func (h *UserHandler) GetMe(c *gin.Context) {
	userID := middleware.GetUserID(c)
	h.respondWithProfile(c, userID, userID)
}

// PUT /api/users/me
func (h *UserHandler) UpdateMe(c *gin.Context) {
	userID := middleware.GetUserID(c)

	var req models.UpdateProfileRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	profile, err := h.userRepo.Update(c.Request.Context(), userID, req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, profile)
}

// POST /api/users/me — creates profile after Supabase signup
func (h *UserHandler) CreateMe(c *gin.Context) {
	userID := middleware.GetUserID(c)

	var body struct {
		Username string `json:"username" binding:"required"`
	}
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	profile, err := h.userRepo.Create(c.Request.Context(), userID, body.Username)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, profile)
}

// GET /api/users/:id
func (h *UserHandler) GetUser(c *gin.Context) {
	targetID := c.Param("id")
	callerID := middleware.GetUserID(c) // may be empty on public routes; caller passes via query if needed
	h.respondWithProfile(c, targetID, callerID)
}

// GET /api/users/:id/entries
func (h *UserHandler) GetUserEntries(c *gin.Context) {
	userID := c.Param("id")
	entries, err := h.entryRepo.GetByUser(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"entries": entries})
}

// GET /api/users/search?q=tiger
func (h *UserHandler) Search(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "q parameter is required"})
		return
	}

	profiles, err := h.userRepo.SearchByUsername(c.Request.Context(), query, 20)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"users": profiles})
}

// POST /api/users/:id/follow
func (h *UserHandler) Follow(c *gin.Context) {
	callerID := middleware.GetUserID(c)
	targetID := c.Param("id")

	if callerID == targetID {
		c.JSON(http.StatusBadRequest, gin.H{"error": "cannot follow yourself"})
		return
	}

	if err := h.userRepo.Follow(c.Request.Context(), callerID, targetID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "followed"})
}

// DELETE /api/users/:id/follow
func (h *UserHandler) Unfollow(c *gin.Context) {
	callerID := middleware.GetUserID(c)
	targetID := c.Param("id")

	if err := h.userRepo.Unfollow(c.Request.Context(), callerID, targetID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "unfollowed"})
}

// GET /api/users/:id/followers
func (h *UserHandler) GetFollowers(c *gin.Context) {
	userID := c.Param("id")
	followers, err := h.userRepo.GetFollowers(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"followers": followers})
}

// GET /api/users/:id/following
func (h *UserHandler) GetFollowing(c *gin.Context) {
	userID := c.Param("id")
	following, err := h.userRepo.GetFollowing(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"following": following})
}

// GET /api/users/:id/compatibility
func (h *UserHandler) Compatibility(c *gin.Context) {
	callerID := middleware.GetUserID(c)
	targetID := c.Param("id")

	compat, err := h.feedRepo.TasteCompatibility(c.Request.Context(), callerID, targetID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, compat)
}

// ─────────────────────────────────────────────
// helpers
// ─────────────────────────────────────────────

func (h *UserHandler) respondWithProfile(c *gin.Context, targetID, callerID string) {
	ctx := c.Request.Context()

	profile, err := h.userRepo.GetByID(ctx, targetID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if profile == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "user not found"})
		return
	}

	followers, following, entries, err := h.userRepo.GetStats(ctx, targetID)
	if err == nil {
		profile.FollowersCount = followers
		profile.FollowingCount = following
		profile.EntriesCount = entries
	}

	if callerID != "" && callerID != targetID {
		isFollowing, _ := h.userRepo.IsFollowing(ctx, callerID, targetID)
		profile.IsFollowing = isFollowing
	}

	c.JSON(http.StatusOK, profile)
}
