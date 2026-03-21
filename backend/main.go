package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/clubup/backend/config"
	"github.com/clubup/backend/internal/handlers"
	"github.com/clubup/backend/internal/repository"
	"github.com/clubup/backend/internal/services"
	"github.com/clubup/backend/router"
)

func main() {
	cfg := config.Load()

	// Database
	ctx := context.Background()
	pool, err := repository.NewPool(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer pool.Close()
	log.Println("Connected to database")

	// Repositories
	userRepo := repository.NewUserRepo(pool)
	entryRepo := repository.NewEntryRepo(pool)
	feedRepo := repository.NewFeedRepo(pool)

	// Services
	golfAPI := services.NewGolfAPIService(cfg.GolfAPIKey, cfg.GolfAPIBaseURL)

	// Handlers
	courseHandler := handlers.NewCourseHandler(golfAPI, entryRepo)
	userHandler := handlers.NewUserHandler(userRepo, entryRepo, feedRepo)
	entryHandler := handlers.NewEntryHandler(entryRepo)
	feedHandler := handlers.NewFeedHandler(feedRepo)

	// Router
	r := router.New(router.Deps{
		SupabaseURL:        cfg.SupabaseURL,
		SupabaseServiceKey: cfg.SupabaseServiceKey,
		Courses:            courseHandler,
		Users:              userHandler,
		Entries:            entryHandler,
		Feed:               feedHandler,
	})

	// Server
	srv := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      r,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	// Graceful shutdown
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

	go func() {
		log.Printf("Server listening on :%s", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server error: %v", err)
		}
	}()

	<-quit
	log.Println("Shutting down server...")

	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Println("Server stopped")
}
