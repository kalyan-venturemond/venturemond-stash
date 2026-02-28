const axios = require('axios');

// --- CONFIGURATION ---
const SARVAM_API_KEY = process.env.SARVAM_API_KEY;

// The AI prompt — this is the "brain" of the app
const EXTRACTION_PROMPT = `You are an expert at reading text extracted from screenshots and receipts.
Analyze the following raw text and return ONLY a valid JSON object. No explanation, no markdown, just raw JSON.

Required fields:
- summary: A short 1-line description of what this is (max 100 characters)
- category: Exactly one of "subscription", "warranty", "receipt", "coupon", "document", "event", or "other"
- expiry_date: The expiry/validity date in YYYY-MM-DD format. If NO date exists, use null.
`;

// --- IMPLEMENTATION A: SARVAM AI ---

async function extractStructuredDataWithSarvam(ocrText) {
    if (!SARVAM_API_KEY) {
        console.warn('⚠️ SARVAM_API_KEY missing. AI extraction skipped.');
        return null;
    }

    try {
        console.log('🧠 Starting Sarvam AI extraction...');

        const response = await axios.post(
            'https://api.sarvam.ai/v1/chat/completions',
            {
                model: 'sarvam-m',
                messages: [
                    {
                        role: 'user',
                        content: EXTRACTION_PROMPT + ocrText
                    }
                ],
                max_tokens: 300,
                temperature: 0 // 0 = deterministic, consistent output
            },
            {
                headers: {
                    'api-subscription-key': SARVAM_API_KEY,
                    'Content-Type': 'application/json'
                }
            }
        );

        const rawContent = response.data.choices[0].message.content;
        console.log('🧠 Raw AI Response:', rawContent);

        // Extract the JSON object from the response (even if there's extra text)
        const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON object found in AI response');
        }

        const parsed = JSON.parse(jsonMatch[0]);
        console.log('✅ AI Extracted:', JSON.stringify(parsed, null, 2));
        return parsed;

    } catch (error) {
        console.error('❌ Sarvam AI Failed:', error.response?.data || error.message);
        // Return null — upload.js will handle the fallback gracefully
        return null;
    }
}

// --- IMPLEMENTATION B: GOOGLE GEMINI (VISION) ---
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function extractStructuredDataWithGemini(fileBuffer, mimetype, ocrFallbackText) {
    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️ GEMINI_API_KEY missing. AI extraction skipped.');
        return null;
    }

    try {
        console.log('🧠 Starting Gemini 2.5 Flash Vision extraction...');
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        // Convert Buffer to InlineData for Gemini
        const imagePart = {
            inlineData: {
                data: fileBuffer.toString("base64"),
                mimeType: mimetype
            }
        };

        const prompt = EXTRACTION_PROMPT +
            (ocrFallbackText ? `\n(Fallback OCR text if image is blurry: ${ocrFallbackText})` : '');

        const result = await model.generateContent([prompt, imagePart]);
        const rawContent = result.response.text();

        console.log('🧠 Raw Gemini Response:', rawContent);

        const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('No JSON object found in Gemini response');
        }

        const parsed = JSON.parse(jsonMatch[0]);
        console.log('✅ Gemini Extracted:', JSON.stringify(parsed, null, 2));
        return parsed;

    } catch (error) {
        console.error('❌ Gemini AI Failed:', error.message);
        return null; // upload.js handles fallback
    }
}

// --- MAIN WRAPPER ---

/**
 * Extract structured data from OCR text/images using an AI LLM.
 * Currently uses Google Gemini Vision natively.
 *
 * @param {string} ocrText - Raw text extracted by Tesseract OCR (fallback)
 * @param {Buffer} fileBuffer - Original image buffer
 * @param {string} mimetype - Original image mimetype
 * @returns {Promise<object|null>} - { summary, category, expiry_date } or null on failure
 */
async function extractStructuredData(ocrText, fileBuffer, mimetype) {
    // 💡 Switching to Gemini Vision — it natively reads the picture (buffer) perfectly!
    return await extractStructuredDataWithGemini(fileBuffer, mimetype, ocrText);
}

module.exports = { extractStructuredData };
