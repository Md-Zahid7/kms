const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createCategory,
    getCategories
} = require('../controllers/product.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.route('/')
    .get(protect, getProducts)
    .post(protect, admin, createProduct);

router.route('/categories')
    .get(protect, getCategories)
    .post(protect, admin, createCategory);

router.route('/:id')
    .get(protect, getProductById)
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
