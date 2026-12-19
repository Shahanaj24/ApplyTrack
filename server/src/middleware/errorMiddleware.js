export const notFound = (request, response) => {
  response.status(404).json({ message: `Route not found: ${request.path}` })
}

export const errorHandler = (error, _request, response, _next) => {
  console.error(error)

  const statusCode = error.statusCode || error.status || 500
  const message =
    statusCode >= 500 ? 'Internal server error.' : error.message

  response.status(statusCode).json({ message })
}
