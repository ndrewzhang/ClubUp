package handlers

import (
	"net/http"

	"github.com/clubup/backend/internal/middleware"
	"github.com/clubup/backend/internal/models"
	"github.com/clubup/backend/internal/repository"
	"github.com/gin-gonic/gin"
)

type EntryHandler struct {
	entryRepo *repository.EntryRepo
}

func NewEntryHandler(entryRepo *repository.EntryRepo) *EntryHandler {
	return &EntryHandler{entryRepo: entryRepo}
}

// GET /api/entries — current user's list
func (h *EntryHandler) List(c *gin.Context) {
	userID := middleware.GetUserID(c)
	entries, err := h.entryRepo.GetByUser(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"entries": entries})
}

// POST /api/entries
func (h *EntryHandler) Create(c *gin.Context) {
	userID := middleware.GetUserID(c)

	var req models.CreateEntryRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	entry, err := h.entryRepo.Create(c.Request.Context(), userID, req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, entry)
}

// PUT /api/entries/:id
func (h *EntryHandler) Update(c *gin.Context) {
	userID := middleware.GetUserID(c)
	entryID := c.Param("id")

	// Verify ownership
	existing, err := h.entryRepo.GetByID(c.Request.Context(), entryID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if existing == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "entry not found"})
		return
	}
	if existing.UserID != userID {
		c.JSON(http.StatusForbidden, gin.H{"error": "not your entry"})
		return
	}

	var req models.UpdateEntryRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	updated, err := h.entryRepo.Update(c.Request.Context(), entryID, req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, updated)
}

// DELETE /api/entries/:id
func (h *EntryHandler) Delete(c *gin.Context) {
	userID := middleware.GetUserID(c)
	entryID := c.Param("id")

	existing, err := h.entryRepo.GetByID(c.Request.Context(), entryID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	if existing == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "entry not found"})
		return
	}
	if existing.UserID != userID {
		c.JSON(http.StatusForbidden, gin.H{"error": "not your entry"})
		return
	}

	if err := h.entryRepo.Delete(c.Request.Context(), entryID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "deleted"})
}

// PUT /api/entries/reorder
func (h *EntryHandler) Reorder(c *gin.Context) {
	userID := middleware.GetUserID(c)

	var req models.ReorderEntriesRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := h.entryRepo.Reorder(c.Request.Context(), userID, req.EntryIDs); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "reordered"})
}
