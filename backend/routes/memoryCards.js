const express = require('express');
const MemoryCard = require('../models/MemoryCard');

const router = express.Router();

/**
 * GET /api/memory-cards
 * Returns all memory cards, newest first
 */
router.get('/memory-cards', async (req, res) => {
    try {
        // Fetch all cards first (newest fallback)
        const rawCards = await MemoryCard.find().sort({ createdAt: -1 }).lean();

        const now = new Date();
        now.setHours(0, 0, 0, 0); // start of today for accurate comparison

        const activeCards = [];
        const expiredCards = [];
        const noExpiryCards = [];

        // 1. Group cards into the 3 buckets
        rawCards.forEach(card => {
            if (!card.expiryDate) {
                noExpiryCards.push(card);
            } else {
                const expDate = new Date(card.expiryDate);
                expDate.setHours(0, 0, 0, 0);

                if (expDate >= now) {
                    activeCards.push(card);
                } else {
                    expiredCards.push(card);
                }
            }
        });

        // 2. Sort Active: Closest to expiring first (Ascending)
        activeCards.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

        // 3. Sort Expired: Most recently expired first (Descending)
        expiredCards.sort((a, b) => new Date(b.expiryDate) - new Date(a.expiryDate));

        // 4. No Expiry is already sorted correctly (newest first) by MongoDB

        // 5. Combine into final sorted timeline
        const sortedCards = [
            ...activeCards,
            ...expiredCards,
            ...noExpiryCards
        ];

        console.log(`📋 Fetched ${sortedCards.length} memory cards (Smart Sorted)`);

        res.status(200).json({
            success: true,
            count: sortedCards.length,
            data: sortedCards
        });

    } catch (error) {
        console.error('❌ Error fetching memory cards:', error);
        res.status(500).json({
            error: 'Failed to fetch memory cards',
            message: error.message
        });
    }
});

module.exports = router;
