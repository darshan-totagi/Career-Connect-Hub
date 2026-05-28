const multer = require('multer');
const multerS3 = require('multer-s3');
const s3 = require('../config/s3');
const path = require('path');
const fs = require('fs');

// Check if AWS credentials are provided and not placeholders
const isAwsConfigured = 
    process.env.AWS_ACCESS_KEY_ID && 
    process.env.AWS_ACCESS_KEY_ID !== 'your_aws_access_key' &&
    process.env.AWS_SECRET_ACCESS_KEY && 
    process.env.AWS_SECRET_ACCESS_KEY !== 'your_aws_secret_key' &&
    process.env.AWS_BUCKET_NAME && 
    process.env.AWS_BUCKET_NAME !== 'your_bucket_name';

let storage;

if (isAwsConfigured) {
    console.log('Using AWS S3 for storage');
    storage = multerS3({
        s3: s3,
        bucket: process.env.AWS_BUCKET_NAME,
        metadata: function (req, file, cb) {
            cb(null, { fieldName: file.fieldname });
        },
        key: function (req, file, cb) {
            cb(null, `resumes/${Date.now().toString()}-${file.originalname}`);
        }
    });
} else {
    console.log('AWS not configured. Using local storage fallback');
    storage = multer.diskStorage({
        destination: function (req, file, cb) {
            const dir = 'uploads/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
            cb(null, dir);
        },
        filename: function (req, file, cb) {
            cb(null, `${Date.now().toString()}-${file.originalname}`);
        }
    });
}

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /pdf|doc|docx/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('Error: Resumes Only! (PDF, DOC, DOCX)'));
        }
    },
    limits: { fileSize: 5000000 } // 5MB limit
});

module.exports = upload;
