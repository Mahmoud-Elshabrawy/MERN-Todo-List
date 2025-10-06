
const express = require('express')

const todoController = require('../Controllers/todoController')


const router = express.Router()

router.route('/')
    .post(todoController.createTask)
    .get(todoController.getAllTasks)

module.exports = router