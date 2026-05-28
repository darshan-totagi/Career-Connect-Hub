const mongoose = require('mongoose');

const savedJobSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    jobId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Job',
        required: true
    }
}, {
    timestamps: true
});

// Prevent saving the same job multiple times for a user
savedJobSchema.index({ userId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model('SavedJob', savedJobSchema);
