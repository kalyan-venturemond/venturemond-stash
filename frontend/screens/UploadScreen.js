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
import { Ionicons } from '@expo/vector-icons';

const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://localhost:5000';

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
            allowsEditing: true,
            aspect: [4, 3],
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
            allowsEditing: true,
            aspect: [4, 3],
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

        setUploading(true);

        try {
            // Create FormData
            const formData = new FormData();

            // Add image to FormData
            const uriParts = selectedImage.uri.split('.');
            const fileType = uriParts[uriParts.length - 1];

            formData.append('image', {
                uri: selectedImage.uri,
                name: `photo.${fileType}`,
                type: `image/${fileType}`,
            });

            // Upload to backend
            const response = await fetch(`${BACKEND_API_URL}/api/upload`, {
                method: 'POST',
                body: formData,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            const data = await response.json();

            if (response.ok) {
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
                throw new Error(data.message || 'Upload failed');
            }

        } catch (error) {
            console.error('Upload error:', error);
            Alert.alert('Upload Failed', error.message);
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
