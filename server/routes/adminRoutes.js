const express = require('express');
const {
    getDashboardAnalytics,
    getAllUsers,
    deleteUser
} = require('../controllers/adminController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardAnalytics);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
