// routes/student.routes.js
const router = require('express').Router()
const controller = require('../controllers/student.controller')
const auth = require('../middlewares/auth.middleware')

router.use(auth)

router.post('/', controller.create)
router.get('/', controller.list)

module.exports = router
