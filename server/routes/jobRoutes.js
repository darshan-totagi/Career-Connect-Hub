const express = require('express');
const {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(getJobs)
    .post(protect, authorize('recruiter', 'admin'), createJob);

router.route('/:id')
    .get(getJob)
    .put(protect, authorize('recruiter', 'admin'), updateJob)
    .delete(protect, authorize('recruiter', 'admin'), deleteJob);

module.exports = router;
