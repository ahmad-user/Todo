package main

import (
	"todo/database"
	"todo/models"
	"todo/routes"

	"github.com/gin-contrib/cors" // <--- import cors
	"github.com/gin-gonic/gin"
)

func main() {
	database.Connect()
	database.DB.AutoMigrate(&models.Todo{})

	r := gin.Default()

	// Izinkan semua origin untuk development
	r.Use(cors.Default())

	todoRoutes := r.Group("/todos")
	routes.TodoRoutes(todoRoutes)

	r.Run(":8080")
}
