package controllers

import (
	"net/http"

	"todo/database"
	"todo/models"
	"todo/utils"

	"github.com/gin-gonic/gin"
)

func CreateTodo(c *gin.Context) {
	var todo models.Todo
	if err := c.ShouldBindJSON(&todo); err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	database.DB.Create(&todo)
	utils.SuccessResponse(c, http.StatusCreated, "Todo created successfully", todo)
}

func GetTodos(c *gin.Context) {
	var todos []models.Todo
	database.DB.Find(&todos)
	utils.SuccessResponse(c, http.StatusOK, "Todos retrieved successfully", todos)
}

func GetTodoByID(c *gin.Context) {
	id := c.Param("id")
	var todo models.Todo
	if err := database.DB.First(&todo, id).Error; err != nil {
		utils.ErrorResponse(c, http.StatusNotFound, "Todo not found")
		return
	}
	utils.SuccessResponse(c, http.StatusOK, "Todo retrieved successfully", todo)
}

func UpdateTodo(c *gin.Context) {
	id := c.Param("id")
	var todo models.Todo
	if err := database.DB.First(&todo, id).Error; err != nil {
		utils.ErrorResponse(c, http.StatusNotFound, "Todo not found")
		return
	}

	if err := c.ShouldBindJSON(&todo); err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	database.DB.Save(&todo)
	utils.SuccessResponse(c, http.StatusOK, "Todo updated successfully", todo)
}

func DeleteTodo(c *gin.Context) {
	id := c.Param("id")
	var todo models.Todo
	if err := database.DB.First(&todo, id).Error; err != nil {
		utils.ErrorResponse(c, http.StatusNotFound, "Todo not found")
		return
	}

	database.DB.Delete(&todo)
	utils.SuccessResponse(c, http.StatusOK, "Todo deleted successfully", nil)
}
