const express = require('express');
const router = express.Router();
const { getStaff, getLogs } = require('../controllers/staff.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.use(protect);
router.use(admin); // All staff management routes require admin

router.get('/', getStaff);
router.get('/logs', getLogs);

module.exports = router;
