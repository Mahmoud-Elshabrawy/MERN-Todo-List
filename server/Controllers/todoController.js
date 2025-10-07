const  mongoose  = require('mongoose')
const Todo = require('../Models/todoModel')
const AppError = require('../utils/appError')
const catchAsync = require('../utils/catchAsync')

exports.checkId = (req, res, next) => {

    if(! mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new AppError(`Invalid ID: ${id}`, 400));
    }
    return next()
}


exports.getAllTasks = catchAsync (async(req, res, next) => {
    const tasks = await Todo.find()
    res.status(200).json({
        status: 'success',
        results: tasks.length,
        data: {
            todos: tasks
        }
    })
})


exports.createTask = catchAsync (async(req, res, next) => {
    const newTask = await Todo.create(req.body)

    res.status(201).json({
        status: 'success',
        data: {
            todo: newTask
        }
    })
})


exports.editTask = catchAsync (async(req, res, next) => {

    const task = await Todo.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    })

    if(!task) {
        return next(new AppError('No Task found with this id', 404))
    }

    res.status(200).json({
        status: 'success',
        data: {
            todo: task
        }
    })
})


exports.deleteTask = catchAsync (async(req, res, next) => {


    const task = await Todo.findByIdAndDelete(req.params.id)
    if(!task) {
        return next(new AppError('No Task found with this id', 404))
    }
    res.status(204).json({
        status: 'success',
        data: {
            todo: null
        }
    })
})