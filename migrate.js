require('dotenv').config()
const fs = require('fs')
const path = require('path')
const db = require('./src/config/database')

async function migrate() {
  const migrationsDir = path.join(__dirname, 'src', 'migrations')
  const files = fs.readdirSync(migrationsDir).sort()

  for (const file of files) {
    console.log(`Running ${file}`)
    const migration = require(path.join(migrationsDir, file))

    if (typeof migration !== 'function') {
      throw new Error(`${file} must export a function`)
    }

    await migration(db)
  }

  console.log('✅ All migrations executed')
  process.exit(0)
}

migrate().catch(err => {
  console.error('❌ Migration failed:', err.message)
  process.exit(1)
})
