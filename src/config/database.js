const mysql = require('mysql2/promise')

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'todo_dev',
  waitForConnections: true,
  enableKeepAlive: true,
})

module.exports = pool
