// services/auth.service.js
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')


exports.login = async ({ email, password, school_id }) => {
  if (!email || !password || !school_id) {
    const err = new Error('Email, password, dan school_id wajib diisi')
    err.status = 422
    throw err
  }

  const user = await User.findByEmailAndSchool(email, school_id)
  if (!user) {
    const err = new Error('Email atau password salah')
    err.status = 401
    throw err
  }

  const match = await bcrypt.compare(password, user.password)
  if (!match) {
    const err = new Error('Email atau password salah')
    err.status = 401
    throw err
  }

  const token = jwt.sign(
    {
      user_id: user.id,
      school_id: user.school_id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  )

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  }
}
