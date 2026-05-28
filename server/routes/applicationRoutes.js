const express = require('express');
const {
    applyForJob,
    getMyApplications,
    getRecruiterApplications,
    updateApplicationStatus
} = require('../controllers/applicationController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.post('/:jobId', protect, authorize('student'), applyForJob);
router.get('/myapplications', protect, authorize('student'), getMyApplications);
router.get('/recruiter', protect, authorize('recruiter', 'admin'), getRecruiterApplications);
router.put('/:id/status', protect, authorize('recruiter', 'admin'), updateApplicationStatus);

module.exports = router;
