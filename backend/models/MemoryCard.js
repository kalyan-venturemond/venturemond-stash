const mongoose = require('mongoose');

const memoryCardSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
        required: true
    },
    extractedText: {
        type: String,
        default: ''
    },
    summary: {
        type: String,
        default: ''
    },
    category: {
        type: String,
        default: 'General'
    },
    expiryDate: {
        type: Date,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('MemoryCard', memoryCardSchema);
