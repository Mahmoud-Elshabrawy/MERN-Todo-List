const Todo = require('../Models/todoModel')




exports.getAllTasks = async(req, res, next) => {
    const tasks = await Todo.find()
    res.status(200).json({
        status: 'success',
        results: tasks.length,
        data: tasks
    })
}
exports.createTask = async(req, res, next) => {
    const newTask = await Todo.create(req.body)

    res.status(201).json({
        status: 'success',
        data: newTask
    })
}