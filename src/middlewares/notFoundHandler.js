const notFoundHandler = (req, res) => {
  res.error(404, `Cannot ${req.method} ${req.url}`)
}

module.exports = notFoundHandler
