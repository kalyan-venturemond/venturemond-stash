const express = require('express');
const multer = require('multer');
const { uploadToS3 } = require('../config/s3');
const MemoryCard = require('../models/MemoryCard');

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        // Accept images only
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed'), false);
        }
        cb(null, true);
    }
});

/**
 * POST /api/upload
 * Upload image and create memory card
 */
router.post('/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file provided' });
        }

        console.log('📸 Received image upload:', {
            filename: req.file.originalname,
            size: req.file.size,
            mimetype: req.file.mimetype
        });

        // Upload to S3
        const imageUrl = await uploadToS3(
            req.file.buffer,
            req.file.originalname,
            req.file.mimetype
        );

        // Create memory card entry
        const memoryCard = new MemoryCard({
            imageUrl: imageUrl,
            extractedText: '', // Will be filled by OCR in Day 3
            summary: '', // Will be filled by AI in Day 4
            category: 'other', // Default category
            expiryDate: null
        });

        await memoryCard.save();

        console.log('✅ Memory card created:', memoryCard._id);

        res.status(201).json({
            success: true,
            message: 'Image uploaded successfully',
            data: {
                id: memoryCard._id,
                imageUrl: memoryCard.imageUrl,
                createdAt: memoryCard.createdAt
            }
        });

    } catch (error) {
        console.error('❌ Upload error:', error);
        res.status(500).json({
            error: 'Upload failed',
            message: error.message
        });
    }
});

// Multer error handler
router.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        console.error('❌ Multer error:', error.message);
        return res.status(400).json({
            error: 'File upload error',
            message: error.message
        });
    } else if (error) {
        console.error('❌ Upload middleware error:', error.message);
        return res.status(400).json({
            error: 'Upload error',
            message: error.message,
            hint: 'This app is designed for mobile devices. Web browser uploads may not work properly. Please test on a mobile device or emulator.'
        });
    }
    next();
});

module.exports = router;
