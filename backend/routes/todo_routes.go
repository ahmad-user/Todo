package routes

import (
	"todo/controllers"

	"github.com/gin-gonic/gin"
)

func TodoRoutes(r *gin.RouterGroup) {
	r.POST("/", controllers.CreateTodo)
	r.GET("/", controllers.GetTodos)
	r.GET("/:id", controllers.GetTodoByID)
	r.PUT("/:id", controllers.UpdateTodo)
	r.DELETE("/:id", controllers.DeleteTodo)
}
