const AWS = require('aws-sdk');

// S3 Configuration
const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'MOCK_KEY',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'MOCK_SECRET',
    region: process.env.AWS_REGION || 'us-east-1'
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'venturemond-stash-images';

/**
 * Upload file to S3
 * @param {Buffer} fileBuffer - File buffer
 * @param {String} fileName - File name
 * @param {String} mimeType - File MIME type
 * @returns {Promise<String>} - S3 URL
 */
const uploadToS3 = async (fileBuffer, fileName, mimeType) => {
    // Mock mode check
    if (!process.env.AWS_ACCESS_KEY_ID) {
        console.log('⚠️  MOCK MODE: S3 credentials not configured');
        console.log(`📁 Would upload: ${fileName} (${fileBuffer.length} bytes)`);
        // Return mock URL for development
        return `https://${BUCKET_NAME}.s3.amazonaws.com/mock/${fileName}`;
    }

    const params = {
        Bucket: BUCKET_NAME,
        Key: `uploads/${Date.now()}-${fileName}`,
        Body: fileBuffer,
        ContentType: mimeType
    };

    try {
        const data = await s3.upload(params).promise();
        console.log('✅ File uploaded to S3:', data.Location);
        return data.Location;
    } catch (error) {
        console.error('❌ S3 upload error:');
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        console.error('Status code:', error.statusCode);
        console.error('Full error:', JSON.stringify(error, null, 2));
        throw new Error(`Failed to upload to S3: ${error.message}`);
    }
};

module.exports = { uploadToS3 };
