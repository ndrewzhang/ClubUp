package services

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"github.com/clubup/backend/internal/models"
)

type GolfAPIService struct {
	apiKey  string
	baseURL string
	client  *http.Client
}

func NewGolfAPIService(apiKey, baseURL string) *GolfAPIService {
	return &GolfAPIService{
		apiKey:  apiKey,
		baseURL: baseURL,
		client:  &http.Client{Timeout: 10 * time.Second},
	}
}

// SearchCourses searches for golf courses by name/location.
func (s *GolfAPIService) SearchCourses(query string, page int) (*models.CourseSearchResult, error) {
	endpoint := fmt.Sprintf("%s/courses", s.baseURL)
	params := url.Values{}
	params.Set("search_query", query)
	params.Set("page", fmt.Sprintf("%d", page))

	req, err := http.NewRequest("GET", endpoint+"?"+params.Encode(), nil)
	if err != nil {
		return nil, fmt.Errorf("build search request: %w", err)
	}
	req.Header.Set("Authorization", "Key "+s.apiKey)

	resp, err := s.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("search courses request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("golf api error %d: %s", resp.StatusCode, body)
	}

	// GolfCourseAPI returns { courses: [...], total: N }
	var raw struct {
		Courses []models.Course `json:"courses"`
		Total   int             `json:"total"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&raw); err != nil {
		return nil, fmt.Errorf("decode search response: %w", err)
	}

	return &models.CourseSearchResult{
		Courses: raw.Courses,
		Total:   raw.Total,
	}, nil
}

// GetCourse fetches a single golf course by its ID.
func (s *GolfAPIService) GetCourse(courseID string) (*models.Course, error) {
	endpoint := fmt.Sprintf("%s/courses/%s", s.baseURL, url.PathEscape(courseID))

	req, err := http.NewRequest("GET", endpoint, nil)
	if err != nil {
		return nil, fmt.Errorf("build get-course request: %w", err)
	}
	req.Header.Set("Authorization", "Key "+s.apiKey)

	resp, err := s.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("get course request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusNotFound {
		return nil, nil
	}
	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("golf api error %d: %s", resp.StatusCode, body)
	}

	// GolfCourseAPI wraps the course in { course: {...} }
	var raw struct {
		Course models.Course `json:"course"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&raw); err != nil {
		return nil, fmt.Errorf("decode course response: %w", err)
	}

	return &raw.Course, nil
}
