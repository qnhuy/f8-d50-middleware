const express = require('express')
const responseFormat = require('./src/middlewares/responseFormat')
const exceptionHandler = require('./src/middlewares/exceptionHandler')
const notFoundHandler = require('./src/middlewares/notFoundHandler')
const { apiRateLimiter } = require('./src/middlewares/rateLimiter')
const appRouter = require('./src/routes')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(responseFormat)
app.use(apiRateLimiter)

app.use('/api', appRouter)

app.get('/test-success', (_, res) => {
  res.success({ message: 'Hello world' })
})

app.get('/test-error', (_, __) => {
  throw new Error('Test exception')
})

app.use(notFoundHandler)
app.use(exceptionHandler)

app.listen(port, () => {
  console.log('Listening on port ' + port)
})
