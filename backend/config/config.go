package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	DatabaseURL        string
	SupabaseURL        string
	SupabaseServiceKey string
	SupabaseJWTSecret  string
	GolfAPIKey         string
	GolfAPIBaseURL     string
	Port               string
}

func Load() *Config {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, reading from environment")
	}

	cfg := &Config{
		DatabaseURL:        mustGet("DATABASE_URL"),
		SupabaseURL:        mustGet("SUPABASE_URL"),
		SupabaseServiceKey: mustGet("SUPABASE_SERVICE_KEY"),
		SupabaseJWTSecret:  mustGet("SUPABASE_JWT_SECRET"),
		GolfAPIKey:         mustGet("GOLF_API_KEY"),
		GolfAPIBaseURL:     getOrDefault("GOLF_API_BASE_URL", "https://api.golfcourseapi.com/v1"),
		Port:               getOrDefault("PORT", "8080"),
	}

	return cfg
}

func mustGet(key string) string {
	val := os.Getenv(key)
	if val == "" {
		log.Fatalf("Required environment variable %s is not set", key)
	}
	return val
}

func getOrDefault(key, def string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return def
}
