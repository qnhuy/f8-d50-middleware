const express = require('express')
const route = express.Router()
const taskRoute = require('./task.route')

route.use('/tasks', taskRoute)

module.exports = route
