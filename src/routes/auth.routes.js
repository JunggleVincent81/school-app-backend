const token = jwt.sign(
  {
    user_id: user.id,
    school_id: user.school_id,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: '15m' } // 🔥 WAJIB
)
