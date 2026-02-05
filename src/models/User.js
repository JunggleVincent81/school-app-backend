const db = require('../config/database')

exports.findByEmailAndSchool = async (email, schoolId) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ? AND school_id = ? LIMIT 1',
    [email, schoolId]
  )
  return rows[0]
}
exports.findByEmail = async (email) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE email = ? LIMIT 1',
    [email]
  )
  return rows[0]
}
