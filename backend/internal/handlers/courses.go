package handlers

import (
	"net/http"
	"strconv"

	"github.com/clubup/backend/internal/repository"
	"github.com/clubup/backend/internal/services"
	"github.com/gin-gonic/gin"
)

type CourseHandler struct {
	golfAPI   *services.GolfAPIService
	entryRepo *repository.EntryRepo
}

func NewCourseHandler(golfAPI *services.GolfAPIService, entryRepo *repository.EntryRepo) *CourseHandler {
	return &CourseHandler{golfAPI: golfAPI, entryRepo: entryRepo}
}

// GET /api/courses/search?q=pebble&page=1
func (h *CourseHandler) Search(c *gin.Context) {
	query := c.Query("q")
	if query == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "q parameter is required"})
		return
	}

	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	if page < 1 {
		page = 1
	}

	result, err := h.golfAPI.SearchCourses(query, page)
	if err != nil {
		c.JSON(http.StatusBadGateway, gin.H{"error": "failed to search courses: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, result)
}

// GET /api/courses/:id
func (h *CourseHandler) GetCourse(c *gin.Context) {
	courseID := c.Param("id")

	course, err := h.golfAPI.GetCourse(courseID)
	if err != nil {
		c.JSON(http.StatusBadGateway, gin.H{"error": "failed to fetch course: " + err.Error()})
		return
	}
	if course == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "course not found"})
		return
	}

	// Enrich with community rating data
	avg, count, err := h.entryRepo.AvgRatingForCourse(c.Request.Context(), courseID)
	if err == nil {
		course.AvgRating = &avg
		course.RatingsCount = count
	}

	c.JSON(http.StatusOK, course)
}

// GET /api/courses/:id/entries
func (h *CourseHandler) GetCourseEntries(c *gin.Context) {
	courseID := c.Param("id")
	entries, err := h.entryRepo.GetByCourse(c.Request.Context(), courseID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"entries": entries})
}
