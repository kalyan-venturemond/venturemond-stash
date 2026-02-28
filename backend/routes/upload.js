const express = require('express');
const multer = require('multer');
const { uploadToS3 } = require('../config/s3');
const { extractText } = require('../services/ocrService');
const { extractStructuredData } = require('../services/aiService');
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

        // Step 1: Extract raw text using Tesseract OCR
        let extractedText = '';
        try {
            console.log('🔍 Starting OCR extraction...');
            extractedText = await extractText(req.file.buffer, req.file.mimetype);
            console.log('📄 Extracted Text Length:', extractedText.length);
            console.log('📄 Extracted Text:\n', extractedText);
        } catch (ocrError) {
            console.warn('⚠️ OCR failed, continuing without text:', ocrError.message);
        }

        // Step 2: Extract structured data using AI
        let summary = '';
        let category = 'other';
        let expiryDate = null;
        try {
            const aiResult = await extractStructuredData(extractedText, req.file.buffer, req.file.mimetype);
            if (aiResult) {
                summary = aiResult.summary || '';
                category = aiResult.category || 'other';
                // Parse expiry_date safely
                if (aiResult.expiry_date) {
                    const parsed = new Date(aiResult.expiry_date);
                    expiryDate = isNaN(parsed.getTime()) ? null : parsed;
                }
            }
        } catch (aiError) {
            console.warn('⚠️ AI extraction failed, continuing without structured data:', aiError.message);
        }

        // Step 3: Create memory card with all extracted data
        const memoryCard = new MemoryCard({
            imageUrl: imageUrl,
            extractedText: extractedText,
            summary: summary,
            category: category,
            expiryDate: expiryDate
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
