const express = require('express');
const {
    register,
    login,
    getMe,
    updateDetails
} = require('../controllers/userController');

const router = express.Router();

const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { parseResume } = require('../utils/resumeParser');
const User = require('../models/User');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/updatedetails', protect, updateDetails);
router.post('/uploadresume', protect, upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No file uploaded' });
        }

        // If S3, it's req.file.location. If local, it's req.file.path/filename
        const fileUrl = req.file.location || `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        
        console.log('File uploaded to:', fileUrl);

        // Update user first with the resume URL
        await User.findByIdAndUpdate(req.user.id, { resumeUrl: fileUrl });

        // NLP/Extraction logic
        let extractedData = {};
        if (!req.file.location) { // Only parse local files for now
            const details = await parseResume(req.file.path);
            if (details) {
                extractedData = details;
                console.log('Extracted details:', details);
                
                // Update user with extracted data
                await User.findByIdAndUpdate(req.user.id, {
                    phone: details.phone || req.user.phone,
                    skills: details.skills.length > 0 ? details.skills : req.user.skills,
                    education: details.education || req.user.education
                });
            }
        }
        
        res.status(200).json({
            success: true,
            data: fileUrl,
            extracted: extractedData
        });
    } catch (err) {
        console.error('Upload error:', err);
        res.status(500).json({ success: false, error: 'Error uploading or parsing resume' });
    }
});

module.exports = router;
