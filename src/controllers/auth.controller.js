const response = require('../utils/response')
const authService = require('../services/auth.service')

exports.login = async (req, res) => {
  try {
    const { email, password, school_id } = req.body

    // Guard ringan di controller (contract clarity)
    if (!email || !password || !school_id) {
      return response.error(
        res,
        'Email, password, dan school_id wajib diisi',
        422
      )
    }

    const result = await authService.login({ email, password, school_id })

    return response.success(res, result, 'Login berhasil')
  } catch (err) {
    return response.error(
      res,
      err.message || 'Server error',
      err.status || 500
    )
  }
}
