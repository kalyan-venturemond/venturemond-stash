import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    StatusBar,
    Animated,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MemoryCardItem from '../components/MemoryCardItem';

const BACKEND_API_URL = 'http://192.168.0.17:5000';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDE_PEEK = 28;   // how many px of the next/prev card peek in
const CARD_SPACING = 10;   // marginHorizontal on each card
const CARD_WIDTH = SCREEN_WIDTH - SIDE_PEEK * 2;
const SNAP_INTERVAL = CARD_WIDTH + CARD_SPACING * 2;

export default function HomeScreen({ navigation }) {
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollX = useRef(new Animated.Value(0)).current;

    // ── Data Fetching ───────────────────────────────────────────
    const fetchCards = useCallback(async () => {
        try {
            setError(null);
            const response = await fetch(`${BACKEND_API_URL}/api/memory-cards`);
            const data = await response.json();
            if (response.ok) {
                setCards(data.data || []);
            } else {
                throw new Error(data.message || 'Failed to fetch cards');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchCards();
        const unsubscribe = navigation.addListener('focus', fetchCards);
        return unsubscribe;
    }, [navigation, fetchCards]);

    const onRefresh = () => { setRefreshing(true); fetchCards(); };

    // Track active dot
    const onScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        {
            useNativeDriver: true,
            listener: (e) => {
                const idx = Math.round(e.nativeEvent.contentOffset.x / SNAP_INTERVAL);
                setActiveIndex(idx);
            },
        }
    );

    // ── Card renderer with scale animation ──────────────────────
    const renderCard = ({ item, index }) => {
        const inputRange = [
            (index - 1) * SNAP_INTERVAL,
            index * SNAP_INTERVAL,
            (index + 1) * SNAP_INTERVAL,
        ];
        const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.91, 1.0, 0.91],
            extrapolate: 'clamp',
        });
        const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.7, 1.0, 0.7],
            extrapolate: 'clamp',
        });

        return (
            <Animated.View
                style={{
                    width: CARD_WIDTH,
                    marginHorizontal: CARD_SPACING,
                    transform: [{ scale }],
                    opacity,
                }}
            >
                <MemoryCardItem card={item} />
            </Animated.View>
        );
    };

    // ── Dot indicators ──────────────────────────────────────────
    const Dots = () => (
        <View style={styles.dotsRow}>
            {cards.map((_, i) => (
                <View
                    key={i}
                    style={[
                        styles.dot,
                        i === activeIndex && styles.dotActive,
                    ]}
                />
            ))}
        </View>
    );

    // ── Loading ─────────────────────────────────────────────────
    if (loading) {
        return (
            <View style={styles.centeredContainer}>
                <ActivityIndicator size="large" color="#16a37e" />
                <Text style={styles.loadingText}>Loading your memories…</Text>
            </View>
        );
    }

    // ── Error ───────────────────────────────────────────────────
    if (error) {
        return (
            <View style={styles.centeredContainer}>
                <Ionicons name="wifi-outline" size={60} color="#fca5a5" />
                <Text style={styles.errorTitle}>Connection Error</Text>
                <Text style={styles.errorSubtitle}>{error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={fetchCards}>
                    <Ionicons name="refresh-outline" size={18} color="#fff" />
                    <Text style={styles.retryText}>Retry</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // ── Empty ───────────────────────────────────────────────────
    if (cards.length === 0 && !loading) {
        return (
            <View style={styles.root}>
                <StatusBar barStyle="dark-content" backgroundColor="#f0f4f8" />
                <View style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>My Stash</Text>
                        <Text style={styles.headerSubtitle}>0 memories saved</Text>
                    </View>
                    <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('Upload')}>
                        <Ionicons name="add" size={26} color="#fff" />
                    </TouchableOpacity>
                </View>
                <View style={styles.emptyContainer}>
                    <Ionicons name="wallet-outline" size={80} color="#cbd5e1" />
                    <Text style={styles.emptyTitle}>Your stash is empty</Text>
                    <Text style={styles.emptySubtitle}>
                        Upload a screenshot to extract details, expiry dates, and more.
                    </Text>
                    <TouchableOpacity
                        style={styles.uploadEmptyBtn}
                        onPress={() => navigation.navigate('Upload')}
                    >
                        <Ionicons name="cloud-upload-outline" size={20} color="#fff" />
                        <Text style={styles.uploadEmptyText}>Upload Screenshot</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    // ── Main carousel ───────────────────────────────────────────
    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor="#f0f4f8" />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>My Stash</Text>
                    <Text style={styles.headerSubtitle}>
                        {cards.length} {cards.length === 1 ? 'memory' : 'memories'} saved
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.addBtn}
                    onPress={() => navigation.navigate('Upload')}
                >
                    <Ionicons name="add" size={26} color="#fff" />
                </TouchableOpacity>
            </View>

            {/* Card counter */}
            <Text style={styles.cardCounter}>
                {activeIndex + 1} of {cards.length}
            </Text>

            {/* Carousel */}
            <Animated.FlatList
                data={cards}
                keyExtractor={(item) => item._id}
                renderItem={renderCard}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={SNAP_INTERVAL}
                snapToAlignment="center"
                decelerationRate="fast"
                contentContainerStyle={{
                    paddingHorizontal: SIDE_PEEK - CARD_SPACING,
                    paddingVertical: 16,
                }}
                onScroll={onScroll}
                scrollEventThrottle={16}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#16a37e']}
                        tintColor="#16a37e"
                    />
                }
            />

            {/* Dots */}
            {cards.length > 1 && <Dots />}

            {/* Pull hint */}
            <Text style={styles.swipeHint}>← Swipe to browse →</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#f0f4f8',
    },
    centeredContainer: {
        flex: 1,
        backgroundColor: '#f0f4f8',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 40,
    },
    loadingText: {
        fontSize: 15,
        color: '#64748b',
        marginTop: 8,
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#334155',
        marginTop: 8,
    },
    errorSubtitle: {
        fontSize: 13,
        color: '#64748b',
        textAlign: 'center',
    },
    retryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#16a37e',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
        gap: 8,
        marginTop: 8,
    },
    retryText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },

    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 4,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0f172a',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#64748b',
        marginTop: 2,
    },
    addBtn: {
        backgroundColor: '#16a37e',
        width: 46,
        height: 46,
        borderRadius: 23,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#16a37e',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
        elevation: 6,
    },

    // Counter
    cardCounter: {
        textAlign: 'center',
        fontSize: 12,
        color: '#94a3b8',
        fontWeight: '600',
        marginTop: 4,
        letterSpacing: 0.5,
    },

    // Dots
    dotsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#cbd5e1',
    },
    dotActive: {
        width: 20,
        backgroundColor: '#16a37e',
    },

    // Swipe hint
    swipeHint: {
        textAlign: 'center',
        fontSize: 11,
        color: '#94a3b8',
        marginTop: 8,
        marginBottom: 12,
        letterSpacing: 0.3,
    },

    // Empty state
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        gap: 12,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#334155',
        marginTop: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 22,
    },
    uploadEmptyBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#16a37e',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 14,
        gap: 8,
        marginTop: 8,
        shadowColor: '#16a37e',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    uploadEmptyText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
});
