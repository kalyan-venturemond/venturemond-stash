import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
} from 'react-native';

// ── Category config ─────────────────────────────────────────────
const CATEGORIES = {
    subscription: { label: 'Subscription', icon: '🔄', color: '#7c3aed', bg: '#f5f3ff' },
    warranty: { label: 'Warranty', icon: '🛡️', color: '#d97706', bg: '#fffbeb' },
    receipt: { label: 'Receipt', icon: '🧾', color: '#0284c7', bg: '#f0f9ff' },
    coupon: { label: 'Coupon', icon: '🎟️', color: '#16a34a', bg: '#f0fdf4' },
    document: { label: 'Document', icon: '📄', color: '#4f46e5', bg: '#eef2ff' },
    event: { label: 'Event', icon: '🎉', color: '#db2777', bg: '#fdf2f8' },
    other: { label: 'Other', icon: '📌', color: '#6b7280', bg: '#f9fafb' },
};

// ── Expiry helpers ───────────────────────────────────────────────
function getExpiryInfo(dateString) {
    if (!dateString) return null;
    const expDate = new Date(dateString);
    const now = new Date();

    // Normalize to midnight for accurate day calculations
    const expDateOnly = new Date(expDate.getFullYear(), expDate.getMonth(), expDate.getDate());
    const nowDateOnly = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const diffMs = expDateOnly - nowDateOnly;
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    const formatted = expDate.toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric',
    });

    const formatDuration = (days) => {
        const absDays = Math.abs(days);

        if (absDays === 1) return days < 0 ? 'Expired yesterday' : 'Expires tomorrow';

        // Simple and clean UI approximation
        if (absDays < 30) {
            return days < 0 ? `Expired ${absDays} days ago` : `Expires in ${absDays} days`;
        }

        const y = Math.floor(absDays / 365);
        const m = Math.floor((absDays % 365) / 30);

        let parts = [];
        if (y > 0) parts.push(`${y} year${y !== 1 ? 's' : ''}`);
        if (m > 0) parts.push(`${m} month${m !== 1 ? 's' : ''}`);

        // Fallback catch just in case
        if (parts.length === 0) parts.push(`${absDays} days`);

        const durationStr = parts.join(' ');
        return days < 0 ? `Expired ${durationStr} ago` : `Expires in ${durationStr}`;
    };

    if (diffDays < 0) {
        return { label: formatDuration(diffDays), sub: formatted, color: '#ef4444', bg: '#fff1f2', icon: '⚠️', expired: true };
    }
    if (diffDays === 0) {
        return { label: 'Expires today!', sub: formatted, color: '#f59e0b', bg: '#fffbeb', icon: '⏰', expired: false };
    }
    if (diffDays <= 7) {
        return { label: formatDuration(diffDays), sub: formatted, color: '#f59e0b', bg: '#fffbeb', icon: '⏰', expired: false };
    }
    return { label: formatDuration(diffDays), sub: formatted, color: '#16a37e', bg: '#f0fdf4', icon: '✅', expired: false };
}

// ── Component ────────────────────────────────────────────────────
export default function MemoryCardItem({ card }) {
    const { imageUrl, summary, category = 'other', expiryDate, createdAt } = card;

    const cat = CATEGORIES[category] || CATEGORIES.other;
    const expiry = getExpiryInfo(expiryDate);

    const savedDate = new Date(createdAt).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric',
    });

    return (
        <View style={styles.card}>

            {/* ── Image ── */}
            {imageUrl ? (
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.image}
                    resizeMode="cover"
                />
            ) : (
                <View style={styles.imagePlaceholder}>
                    <Text style={styles.imagePlaceholderIcon}>🖼️</Text>
                    <Text style={styles.imagePlaceholderText}>No image</Text>
                </View>
            )}

            {/* ── Content ── */}
            <View style={styles.content}>

                {/* Category badge (top accent) */}
                <View style={[styles.categoryBadge, { backgroundColor: cat.bg }]}>
                    <Text style={[styles.categoryText, { color: cat.color }]}>
                        {cat.icon}  {cat.label}
                    </Text>
                </View>

                {/* Summary */}
                <Text style={styles.summary} numberOfLines={2}>
                    {summary && summary.trim().length > 0
                        ? summary
                        : 'No summary available'}
                </Text>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Expiry row */}
                {expiry ? (
                    <View style={[styles.expiryRow, { backgroundColor: expiry.bg }]}>
                        <Text style={styles.expiryIcon}>{expiry.icon}</Text>
                        <View>
                            <Text style={[styles.expiryLabel, { color: expiry.color }]}>
                                {expiry.label}
                            </Text>
                            <Text style={styles.expirySub}>{expiry.sub}</Text>
                        </View>
                    </View>
                ) : (
                    <View style={[styles.expiryRow, { backgroundColor: '#f8fafc' }]}>
                        <Text style={styles.expiryIcon}>📅</Text>
                        <Text style={styles.noExpiry}>No expiry date</Text>
                    </View>
                )}

                {/* Footer */}
                <Text style={styles.savedDate}>Saved on {savedDate}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        overflow: 'hidden',
        // Premium shadow
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.10,
        shadowRadius: 20,
        elevation: 8,
    },

    // Image
    image: {
        width: '100%',
        height: 175,
    },
    imagePlaceholder: {
        width: '100%',
        height: 175,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    imagePlaceholderIcon: {
        fontSize: 36,
    },
    imagePlaceholderText: {
        fontSize: 13,
        color: '#94a3b8',
    },

    // Content
    content: {
        padding: 18,
        gap: 12,
    },

    // Category
    categoryBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.2,
    },

    // Summary
    summary: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        lineHeight: 24,
    },

    // Divider
    divider: {
        height: 1,
        backgroundColor: '#f1f5f9',
    },

    // Expiry
    expiryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 12,
    },
    expiryIcon: {
        fontSize: 20,
    },
    expiryLabel: {
        fontSize: 14,
        fontWeight: '700',
    },
    expirySub: {
        fontSize: 11,
        color: '#94a3b8',
        marginTop: 1,
    },
    noExpiry: {
        fontSize: 13,
        color: '#94a3b8',
        fontWeight: '500',
    },

    // Footer
    savedDate: {
        fontSize: 11,
        color: '#cbd5e1',
        fontWeight: '500',
        textAlign: 'right',
    },
});
