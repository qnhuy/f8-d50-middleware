const taskModel = require('../models/task.model')

class TaskController {
  async findAll(req, res) {
    const results = await taskModel.findAll()
    res.success(results)
  }

  async findOne(req, res) {
    const id = req.params.id
    const result = await taskModel.findOne(id)
    if (!result.length) return res.error(404, 'Resource not found')
    res.success(result)
  }

  async create(req, res) {
    const taskTitle = req.body.title
    if (!taskTitle) return res.error(400, 'Title is required')
    const result = await taskModel.create({ title: taskTitle })
    res.success(result)
  }

  async update(req, res) {
    const data = req.body

    if (Object.keys(data).length === 0) {
      return res.error(400, 'No data provided')
    }

    if (
      Object.keys(data).some((key) => !['title', 'completed'].includes(key))
    ) {
      return res.error(400, 'Invalid fields provided')
    }

    const result = await taskModel.update(req.params.id, data)
    if (result === 0) return res.error(404, 'Resource not found')
    res.success(result)
  }

  async remove(req, res) {
    const result = await taskModel.remove(req.params.id)
    if (result === 0) return res.error(404, 'Resource not found')
    res.success(result)
  }
}

module.exports = new TaskController()
