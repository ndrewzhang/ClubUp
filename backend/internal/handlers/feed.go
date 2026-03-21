package handlers

import (
	"net/http"
	"strconv"

	"github.com/clubup/backend/internal/middleware"
	"github.com/clubup/backend/internal/repository"
	"github.com/gin-gonic/gin"
)

type FeedHandler struct {
	feedRepo *repository.FeedRepo
}

func NewFeedHandler(feedRepo *repository.FeedRepo) *FeedHandler {
	return &FeedHandler{feedRepo: feedRepo}
}

// GET /api/feed?limit=20&offset=0
func (h *FeedHandler) GetFeed(c *gin.Context) {
	userID := middleware.GetUserID(c)

	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "20"))
	offset, _ := strconv.Atoi(c.DefaultQuery("offset", "0"))

	if limit < 1 || limit > 100 {
		limit = 20
	}

	items, err := h.feedRepo.GetFeed(c.Request.Context(), userID, limit, offset)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"items":  items,
		"limit":  limit,
		"offset": offset,
	})
}
