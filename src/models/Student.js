const db = require('../config/database')

exports.create = async ({ name, nis, school_id }) => {
  const [result] = await db.query(
    `INSERT INTO students (name, nis, school_id)
     VALUES (?, ?, ?)`,
    [name, nis, school_id]
  )

  return {
    id: result.insertId,
    name,
    nis,
    school_id
  }
}

exports.findBySchool = async (schoolId) => {
  const [rows] = await db.query(
    'SELECT * FROM students WHERE school_id = ? ORDER BY id DESC',
    [schoolId]
  )
  return rows
}
