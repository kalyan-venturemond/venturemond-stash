const Tesseract = require('tesseract.js');

// --- IMPLEMENTATION: TESSERACT.JS (REPLACEMENT FOR FAILED SARVAM API) ---

/**
 * Extract text using Tesseract.js (Local OCR)
 * @param {Buffer} fileBuffer - Image file buffer
 * @param {string} mimetype - Image mimetype
 * @returns {Promise<string>} - Extracted text
 */
async function extractTextWithTesseract(fileBuffer, mimetype) {
    try {
        console.log('🚀 Starting Tesseract OCR (Local)...');

        // Tesseract.js can take buffer directly
        const { data: { text } } = await Tesseract.recognize(
            fileBuffer,
            'eng', // English language model (perfect for your screenshot)
            // { logger: m => console.log(m) } // Optional: log progress
        );

        console.log('✅ OCR Completed Successfully!');

        return text.trim();

    } catch (error) {
        console.error('❌ Tesseract OCR Failed:', error.message);
        return '';
    }
}

// --- MAIN WRAPPER ---

/**
 * Currently uses Sarvam Vision. Can be switched easily.
 * 
 * @param {Buffer} fileBuffer 
 * @param {string} mimetype 
 * @returns {Promise<string>}
 */
async function extractText(fileBuffer, mimetype) {
    // SWITCH HERE: Change this line to use a different provider
    return await extractTextWithTesseract(fileBuffer, mimetype);
}

module.exports = { extractText };
