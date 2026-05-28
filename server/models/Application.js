const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    jobId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Job',
        required: true
    },
    recruiterId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    resumeUrl: {
        type: String,
        required: [true, 'Please provide a resume URL']
    },
    status: {
        type: String,
        enum: ['Pending', 'Shortlisted', 'Rejected', 'Selected'],
        default: 'Pending'
    },
    appliedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);
