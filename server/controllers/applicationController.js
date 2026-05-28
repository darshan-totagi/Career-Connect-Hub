const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private (Student only)
exports.applyForJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job) {
            return res.status(404).json({ success: false, error: 'Job not found' });
        }

        // Check if already applied
        const userId = req.user?._id || req.user?.id;
        
        if (!userId) {
            return res.status(401).json({ success: false, error: 'User not authenticated' });
        }

        const alreadyApplied = await Application.findOne({
            userId: userId,
            jobId: req.params.jobId
        });

        if (alreadyApplied) {
            return res.status(400).json({ success: false, error: 'Already applied for this job' });
        }

        // Fetch full user to get resumeUrl
        const user = await User.findById(userId);
        const resumeUrl = req.body?.resumeUrl || user?.resumeUrl;

        console.log('Applying user:', userId);
        console.log('Resume URL found:', resumeUrl);

        if (!resumeUrl) {
            return res.status(400).json({ success: false, error: 'Please upload a resume first in your profile section' });
        }

        const application = await Application.create({
            userId: userId,
            jobId: req.params.jobId,
            recruiterId: job.postedBy,
            resumeUrl: resumeUrl
        });

        // Create notification for recruiter
        await Notification.create({
            userId: job.postedBy,
            message: `New application received for ${job.title}`
        });

        res.status(201).json({
            success: true,
            data: application
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get user's applications
// @route   GET /api/applications/myapplications
// @access  Private (Student only)
exports.getMyApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ userId: req.user.id })
            .populate('jobId', 'title company location')
            .sort('-appliedAt');

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get applications for a recruiter's jobs
// @route   GET /api/applications/recruiter
// @access  Private (Recruiter only)
exports.getRecruiterApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ recruiterId: req.user.id })
            .populate('jobId', 'title')
            .populate('userId', 'name email skills education')
            .sort('-appliedAt');

        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter only)
exports.updateApplicationStatus = async (req, res, next) => {
    try {
        let application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ success: false, error: 'Application not found' });
        }

        // Make sure recruiter is the one who posted the job
        if (application.recruiterId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized to update this application' });
        }

        application = await Application.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        // Create notification for student
        await Notification.create({
            userId: application.userId,
            message: `Your application status for job ID ${application.jobId} has been updated to ${req.body.status}`
        });

        res.status(200).json({
            success: true,
            data: application
        });
    } catch (err) {
        next(err);
    }
};
