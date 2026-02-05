const response = require('../utils/response')
const { Student } = require('../models')

exports.create = async (req, res) => {
  try {
    const { name, nis } = req.body
    const schoolId = req.auth.schoolId

    if (!name || !nis) {
      return response.error(res, 'Data tidak lengkap', 422)
    }

    const student = await Student.create({
      name,
      nis,
      school_id: schoolId
    })

    return response.success(res, student, 'Student created', 201)
  } catch (err) {
    console.error(err)
    return response.error(res, 'Server error', 500)
  }
}

exports.list = async (req, res) => {
  try {
    const schoolId = req.auth.schoolId

    const students = await Student.findBySchool(schoolId)

    return response.success(res, students)
  } catch (err) {
    console.error(err)
    return response.error(res, 'Server error', 500)
  }
}
