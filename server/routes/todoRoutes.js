
const express = require('express')

const todoController = require('../Controllers/todoController')


const router = express.Router()

router.route('/')
    .post(todoController.createTask)
    .get(todoController.getAllTasks)


router.route('/:id')
    .delete(todoController.checkId, todoController.deleteTask)
    .patch(todoController.checkId ,todoController.editTask)

module.exports = router