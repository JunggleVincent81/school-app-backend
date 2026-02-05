require('dotenv').config()
const bcrypt = require('bcrypt')
const db = require('./src/config/database')

async function seed() {
  // 1. Insert school
  const [schoolResult] = await db.query(
    `INSERT INTO schools (name, address) VALUES (?, ?)`,
    ['Sekolah Demo', 'Jl. Contoh No. 1']
  )

  const schoolId = schoolResult.insertId

  // 2. Hash password admin
  const hashedPassword = await bcrypt.hash('admin123', 10)

  // 3. Insert admin user
  await db.query(
    `INSERT INTO users (school_id, name, email, password, role)
     VALUES (?, ?, ?, ?, ?)`,
    [
      schoolId,
      'Admin Sekolah',
      'admin@sekolahdemo.id',
      hashedPassword,
      'admin'
    ]
  )

  console.log('✅ Seed data created')
  console.log('Admin login:')
  console.log('Email: admin@sekolahdemo.id')
  console.log('Password: admin123')

  process.exit(0)
}

seed().catch(err => {
  console.error('❌ Seed failed:', err.message)
  process.exit(1)
})
