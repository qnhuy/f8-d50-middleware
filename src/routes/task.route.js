const express = require('express')
const taskController = require('../controllers/task.controller')
const route = express.Router()

route.get('/', taskController.findAll)
route.get('/:id', taskController.findOne)
route.post('/', taskController.create)
route.patch('/:id', taskController.update)
route.delete('/:id', taskController.remove)

module.exports = route
