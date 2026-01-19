const express = require('express');
const router = express.Router();
const { createOrder, getOrders, getStats } = require('../controllers/billing.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.use(protect);

router.route('/')
    .post(createOrder)
    .get(getOrders);

router.get('/stats', admin, getStats);

module.exports = router;
