const pool = require('../config/database')

class TaskModel {
  async findAll() {
    const [results] = await pool.execute('select * from tasks')
    return results
  }

  async findOne(id) {
    const [results] = await pool.execute('select * from tasks where id = ?', [
      id,
    ])
    return results[0] || null
  }

  async create(taskData) {
    const fields = Object.keys(taskData).join(', ')
    const placeholders = Object.keys(taskData)
      .map(() => '?')
      .join(', ')
    const values = Object.values(taskData)

    const [results] = await pool.execute(
      `insert into tasks (${fields}) values (${placeholders})`,
      values,
    )
    const [newTask] = await pool.execute('select * from tasks where id = ?', [
      results.insertId,
    ])

    return newTask
  }

  async update(id, data) {
    const fields = Object.keys(data)
      .map((key) => `${key} = ?`)
      .join(', ')
    const values = [...Object.values(data), id]
    const [results] = await pool.execute(
      `update tasks set ${fields} where id = ?`,
      values,
    )
    return results.affectedRows
  }

  async destroy(id) {
    const [results] = await pool.execute('delete from tasks where id = ?', [id])
    return results.affectedRows
  }
}

module.exports = new TaskModel()
