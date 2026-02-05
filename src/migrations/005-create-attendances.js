module.exports = async (db) => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS attendances (
      id INT AUTO_INCREMENT PRIMARY KEY,
      school_id INT NOT NULL,
      student_id INT NOT NULL,
      date DATE NOT NULL,
      status ENUM('H', 'I', 'S', 'A') NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      UNIQUE KEY unique_attendance (student_id, date),
      INDEX (school_id),
      INDEX (student_id)
    )
  `)
}
