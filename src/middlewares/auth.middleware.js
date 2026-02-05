// middlewares/auth.middleware.js
const jwt = require('jsonwebtoken')
const response = require('../utils/response')

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response.error(res, 'Unauthorized', 401)
  }

  const token = authHeader.split(' ')[1]

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)

    req.auth = {
      userId: payload.user_id,
      schoolId: payload.school_id,
      role: payload.role
    }

    return next()
  } catch (err) {
    return response.error(res, 'Invalid or expired token', 401)
  }
}
