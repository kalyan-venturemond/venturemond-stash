import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert,
    ActivityIndicator,
    ScrollView
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Network from 'expo-network';
import { Ionicons } from '@expo/vector-icons';

const BACKEND_API_URL = 'http://192.168.0.17:5000';

export default function UploadScreen({ navigation }) {
    const [selectedImage, setSelectedImage] = useState(null);
    const [uploading, setUploading] = useState(false);

    // Request camera permissions
    const requestCameraPermission = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert(
                'Permission Required',
                'Camera permission is required to take photos'
            );
            return false;
        }
        return true;
    };

    // Request gallery permissions
    const requestGalleryPermission = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert(
                'Permission Required',
                'Gallery permission is required to select photos'
            );
            return false;
        }
        return true;
    };

    // Pick image from gallery
    const pickImageFromGallery = async () => {
        const hasPermission = await requestGalleryPermission();
        if (!hasPermission) return;

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: false,  // No forced crop — use full image for best OCR
            quality: 0.8,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0]);
        }
    };

    // Take photo with camera
    const takePhoto = async () => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) return;

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: false,  // No forced crop — use full image for best OCR
            quality: 0.8,
        });

        if (!result.canceled) {
            setSelectedImage(result.assets[0]);
        }
    };

    // Upload image to backend
    const uploadImage = async () => {
        if (!selectedImage) {
            Alert.alert('No Image', 'Please select an image first');
            return;
        }

        // PRE-FLIGHT: Network Connection Check
        try {
            const networkState = await Network.getNetworkStateAsync();
            if (!networkState.isConnected) {
                Alert.alert(
                    'No Internet Connection',
                    'Please turn on WiFi or mobile data and try again.',
                    [{ text: 'Retry', style: 'default' }]
                );
                return; // Stop upload instantly
            }
        } catch (e) {
            console.log('⚠️ Network check skipped:', e);
        }

        setUploading(true);

        try {
            console.log('🚀 Starting upload...');
            console.log('📸 Image URI:', selectedImage.uri);
            console.log('🌐 Backend URL:', BACKEND_API_URL);

            // Create FormData
            const formData = new FormData();

            // Get file extension
            const uriParts = selectedImage.uri.split('.');
            const fileType = uriParts[uriParts.length - 1];

            // For React Native, we need to append the file with proper format
            const file = {
                uri: selectedImage.uri,
                name: `photo_${Date.now()}.${fileType}`,
                type: `image/${fileType}`,
            };

            console.log('📦 File object:', file);
            formData.append('image', file);

            console.log('📤 Sending request to:', `${BACKEND_API_URL}/api/upload`);

            // Upload to backend
            // IMPORTANT: Don't set Content-Type header - let fetch set it automatically with boundary
            const response = await fetch(`${BACKEND_API_URL}/api/upload`, {
                method: 'POST',
                body: formData,
            });

            console.log('📥 Response status:', response.status);

            const data = await response.json();
            console.log('📄 Response data:', data);

            if (response.ok) {
                console.log('✅ Upload successful!');
                Alert.alert(
                    'Success!',
                    'Image uploaded successfully',
                    [
                        {
                            text: 'OK',
                            onPress: () => {
                                setSelectedImage(null);
                                navigation.navigate('Home');
                            }
                        }
                    ]
                );
            } else {
                throw new Error(data.message || data.error || 'Upload failed');
            }

        } catch (error) {
            console.error('❌ Upload error:', error);
            console.error('❌ Error details:', {
                message: error.message,
                name: error.name,
                stack: error.stack
            });
            // It's a server/upload error but we keep it friendly for users
            Alert.alert(
                'Upload Failed',
                'We could not save your memory. Please try again or check your connection later.',
                [{ text: 'Retry', style: 'default' }]
            );
        } finally {
            setUploading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Upload Screenshot</Text>
            <Text style={styles.subtitle}>
                Capture or select an image to extract information
            </Text>

            {/* Image Preview */}
            {selectedImage ? (
                <View style={styles.imagePreviewContainer}>
                    <Image
                        source={{ uri: selectedImage.uri }}
                        style={styles.imagePreview}
                    />
                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => setSelectedImage(null)}
                    >
                        <Ionicons name="close-circle" size={32} color="#ff4444" />
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.placeholderContainer}>
                    <Ionicons name="image-outline" size={80} color="#ccc" />
                    <Text style={styles.placeholderText}>No image selected</Text>
                </View>
            )}

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={pickImageFromGallery}
                    disabled={uploading}
                >
                    <Ionicons name="images-outline" size={24} color="#fff" />
                    <Text style={styles.buttonText}>Pick from Gallery</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={takePhoto}
                    disabled={uploading}
                >
                    <Ionicons name="camera-outline" size={24} color="#fff" />
                    <Text style={styles.buttonText}>Take Photo</Text>
                </TouchableOpacity>
            </View>

            {/* Upload Button */}
            {selectedImage && (
                <TouchableOpacity
                    style={[styles.uploadButton, uploading && styles.uploadButtonDisabled]}
                    onPress={uploadImage}
                    disabled={uploading}
                >
                    {uploading ? (
                        <>
                            <ActivityIndicator color="#fff" style={{ marginRight: 10 }} />
                            <Text style={styles.uploadButtonText}>Uploading...</Text>
                        </>
                    ) : (
                        <>
                            <Ionicons name="cloud-upload-outline" size={24} color="#fff" />
                            <Text style={styles.uploadButtonText}>Upload Image</Text>
                        </>
                    )}
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    imagePreviewContainer: {
        position: 'relative',
        marginBottom: 30,
        alignItems: 'center',
    },
    imagePreview: {
        width: '100%',
        height: 300,
        borderRadius: 12,
        resizeMode: 'contain',
    },
    removeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#fff',
        borderRadius: 16,
    },
    placeholderContainer: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        marginBottom: 30,
        borderWidth: 2,
        borderColor: '#e0e0e0',
        borderStyle: 'dashed',
    },
    placeholderText: {
        marginTop: 10,
        fontSize: 16,
        color: '#999',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#16a37e',
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 8,
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0066cc',
        padding: 18,
        borderRadius: 8,
        marginTop: 10,
    },
    uploadButtonDisabled: {
        backgroundColor: '#999',
    },
    uploadButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});
