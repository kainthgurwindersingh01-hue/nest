// src/screens/AddMemoryScreen.tsx
import React, { useState, useLayoutEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    TextInput,
    ScrollView,
    Platform, 
    Alert, 
    Image, 
    PermissionsAndroid, // Re-added for image picker
    ActionSheetIOS,   // Re-added for image picker
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App'; // Adjust path if needed
import Icon from 'react-native-vector-icons/Ionicons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { // Re-added image picker imports
    launchCamera,
    launchImageLibrary,
    ImagePickerResponse,
    Asset,
    CameraOptions,
    ImageLibraryOptions,
} from 'react-native-image-picker'; 

type AddMemoryScreenProps = StackScreenProps<RootStackParamList, 'AddEntry'>;

interface MoodButtonProps {
    emoji: string;
    color: string;
    isSelected: boolean;
    onPress: (emoji: string) => void;
}

// Helper function to darken a hex color
const darkenColor = (color: string, percent: number): string => {
    let num = parseInt(color.replace("#",""), 16),
    amt = Math.round(2.55 * percent * 100),
    R = (num >> 16) - amt,
    G = (num >> 8 & 0x00FF) - amt,
    B = (num & 0x0000FF) - amt;
    R = R < 0 ? 0 : R; G = G < 0 ? 0 : G; B = B < 0 ? 0 : B;
    return "#" + (0x1000000 + R*0x10000 + G*0x100 + B).toString(16).slice(1);
};

const MoodButton: React.FC<MoodButtonProps> = ({ emoji, color, isSelected, onPress }) => (
    <TouchableOpacity
        style={[
            styles.moodButton,
            { 
                backgroundColor: color, 
                borderWidth: 2, 
                borderColor: isSelected ? darkenColor(color, 30) : color,
                transform: [{ scale: isSelected ? 1.05 : 1 }], 
            },
        ]}
        onPress={() => onPress(emoji)}
    >
        <Text style={styles.moodEmojiText}>{emoji}</Text>
    </TouchableOpacity>
);

const AddMemoryScreen: React.FC<AddMemoryScreenProps> = ({ navigation }) => {
    const [headline, setHeadline] = useState('');
    const [memoryText, setMemoryText] = useState('');
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [currentMemoryDate, setCurrentMemoryDate] = useState<Date>(new Date());
    const [showDatePickerModal, setShowDatePickerModal] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false); 
    const [selectedImage, setSelectedImage] = useState<Asset | null>(null); // Re-added for image functionality

    // --- Image Picker Logic (Re-added) ---
    const handleImageResponse = (response: ImagePickerResponse) => {
        if (response.didCancel) {
            console.log('User cancelled image picker');
        } else if (response.errorCode) {
            console.log('ImagePicker Error: ', response.errorMessage);
            Alert.alert('Image Picker Error', response.errorMessage || 'Could not select image.');
        } else if (response.assets && response.assets.length > 0) {
            setSelectedImage(response.assets[0]); 
        }
    };
    
    const commonImagePickerOptions: CameraOptions | ImageLibraryOptions = {
        mediaType: 'photo',
        quality: 0.7, 
        saveToPhotos: true, 
    };

    const openCamera = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: "Camera Permission",
                        message: "This app needs access to your camera.",
                        buttonPositive: "OK",
                        buttonNegative: "Cancel",
                    }
                );
                if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                    Alert.alert("Permission Denied", "Camera permission is required.");
                    return;
                }
            } catch (err) {
                console.warn("Camera permission error:", err);
                return;
            }
        }
        launchCamera(commonImagePickerOptions as CameraOptions, handleImageResponse);
    };

    const openGallery = () => {
        launchImageLibrary(commonImagePickerOptions as ImageLibraryOptions, handleImageResponse);
    };

    const handleChooseImageSource = () => {
        if (Platform.OS === 'ios') {
            ActionSheetIOS.showActionSheetWithOptions(
                {
                    options: ['Cancel', 'Take Photo...', 'Choose from Library...'],
                    cancelButtonIndex: 0,
                },
                (buttonIndex) => {
                    if (buttonIndex === 1) openCamera();
                    else if (buttonIndex === 2) openGallery();
                }
            );
        } else { 
            Alert.alert(
                "Add Image",
                "Choose an option:",
                [
                    { text: "Take Photo...", onPress: openCamera },
                    { text: "Choose from Library...", onPress: openGallery },
                    { text: "Cancel", style: "cancel" }
                ],
                { cancelable: true }
            );
        }
    };
    // --- End of Image Picker Logic ---

    const handleFavoritePress = () => {
        setIsFavorite(prev => !prev);
    };

    // The header actions intentionally capture the latest component state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useLayoutEffect(() => {
        navigation.setOptions({
            // headerTitle: "Add Memory", // Title is set in App.tsx
            headerRight: () => (
                <View style={styles.headerRightContainer}>
                    <TouchableOpacity onPress={handleChooseImageSource} style={styles.headerIconButton}>
                        <Image 
                            source={require('../../assets/icons/gallery-flower-icon.png')} // ADJUST PATH TO YOUR GALLERY FLOWER ICON
                            style={styles.headerCustomIcon}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleFavoritePress} style={styles.headerIconButton}>
                        {isFavorite ? (
                            <Image 
                                source={require('../../assets/icons/custom-black-star.png')} // ADJUST PATH TO YOUR FILLED BLACK STAR ICON
                                style={styles.headerCustomIcon} // Using same style for consistency, adjust if needed
                            />
                        ) : (
                            <Icon name="star-outline" size={26} color="#000000" />
                        )}
                    </TouchableOpacity>
                </View>
            ),
        });
    }, [navigation, isFavorite]); // eslint-disable-line react-hooks/exhaustive-deps


    const moods = [
        { emoji: '😞', color: '#FFD6D6', value: 'sad' },         
        { emoji: '🙁', color: '#FFE9C5', value: 'disappointed' }, 
        { emoji: '😐', color: '#FFFACD', value: 'neutral' },      
        { emoji: '😊', color: '#E0F2E3', value: 'happy' },         
        { emoji: '😄', color: '#D3ECDA', value: 'very_happy' },    
    ];

    const handleMoodSelect = (emoji: string) => {
        setSelectedMood(emoji === selectedMood ? null : emoji);
    };

    const handleSaveMemory = () => {
        if (!headline.trim() && !memoryText.trim()) {
            Alert.alert("Empty Memory", "Please add a headline or some text for your memory.");
            return;
        }
        if (!selectedMood) {
            Alert.alert("Missing Mood", "Please select a mood for your memory.");
            return;
        }

        const newMemoryData = {
            id: Date.now().toString(),
            date: formatDate(currentMemoryDate), 
            headline: headline.trim(),
            memoryText: memoryText.trim(),
            mood: selectedMood,
            isFavorite: isFavorite, 
            imageUri: selectedImage?.uri || null, // Save image URI
        };

        console.log('Saving memory:', newMemoryData);
        Alert.alert("Memory Saved", "Your memory has been saved (simulated).");
        navigation.goBack(); 
    };

    const formatDate = (date: Date): string => {
        const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
        return date.toLocaleDateString('en-GB', options); 
    };
    
    const onDateChangeFromPicker = (event: DateTimePickerEvent, selectedDate?: Date) => {
        const currentDateValue = selectedDate || currentMemoryDate;
        setShowDatePickerModal(Platform.OS === 'ios'); 
        if (event.type === "set" && currentDateValue) {
            setCurrentMemoryDate(currentDateValue);
             if (Platform.OS === 'android' || (Platform.OS === 'ios' && event.type === "set")) {
                 setShowDatePickerModal(false); 
            }
        } else if (event.type === "dismissed" || (Platform.OS === 'android' && event.type === "neutralButtonPressed")) {
            setShowDatePickerModal(false);
        }
    };

    const changeDate = (direction: 'previous' | 'next') => {
        setCurrentMemoryDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setDate(prevDate.getDate() + (direction === 'next' ? 1 : -1));
            return newDate;
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <View style={styles.container}>
                <ScrollView style={styles.contentContainer} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                    <View style={styles.datePickerContainer}>
                        <TouchableOpacity onPress={() => changeDate('previous')} style={styles.dateArrowButton}>
                            <Icon name="chevron-back-outline" size={24} color="#007AFF" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setShowDatePickerModal(true)} style={styles.dateTextContainer}>
                            <Icon name="calendar-outline" size={20} color="#333333" style={styles.dateIcon} />
                            <Text style={styles.dateText}>{formatDate(currentMemoryDate)}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => changeDate('next')} style={styles.dateArrowButton}>
                            <Icon name="chevron-forward-outline" size={24} color="#007AFF" />
                        </TouchableOpacity>
                    </View>

                    {showDatePickerModal && (
                        <DateTimePicker
                            testID="dateTimePicker"
                            value={currentMemoryDate}
                            mode="date"
                            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                            onChange={onDateChangeFromPicker}
                        />
                    )}
                    
                    {/* Image Preview - Placed before headline */}
                    {selectedImage && selectedImage.uri && (
                        <View style={styles.imagePreviewContainer}>
                            <Image source={{ uri: selectedImage.uri }} style={styles.imagePreview} resizeMode="cover" />
                            <TouchableOpacity onPress={() => setSelectedImage(null)} style={styles.removeImageButton}>
                                <Icon name="close-circle" size={30} color="#FFFFFF" style={styles.removeImageIcon}/>
                            </TouchableOpacity>
                        </View>
                    )}

                    <TextInput
                        style={styles.headlineInput} 
                        placeholder="Headline" 
                        placeholderTextColor="#C7C7CD"
                        value={headline}
                        onChangeText={setHeadline}
                        maxLength={100}
                    />
                    
                    <TextInput
                        style={styles.memoryInput} 
                        placeholder="Start typing..." 
                        placeholderTextColor="#C7C7CD"
                        multiline
                        textAlignVertical="top" 
                        value={memoryText}
                        onChangeText={setMemoryText}
                    />

                    <Text style={styles.moodSelectorTitle}>How are you feeling?</Text>
                    
                    <View style={styles.moodSelector}>
                        {moods.map((mood) => (
                            <MoodButton
                                key={mood.emoji}
                                emoji={mood.emoji}
                                color={mood.color}
                                isSelected={selectedMood === mood.emoji}
                                onPress={handleMoodSelect}
                            />
                        ))}
                    </View>
                </ScrollView>

                <TouchableOpacity style={styles.saveButton} onPress={handleSaveMemory}>
                    <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF', 
    },
    container: { 
        flex: 1,
        backgroundColor: '#FFFFFF', 
    },
    headerRightContainer: { // Container for multiple icons in headerRight
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10, // Adjust as needed
    },
    headerIconButton: { // Style for each icon's touchable area in the header
        paddingHorizontal: 8, // Spacing between icons
        paddingVertical: 5,
    },
    headerCustomIcon: { // Style for your custom image icons in the header
        width: 24, 
        height: 24,
    },
    // headerFavoriteIcon is now headerCustomIcon if sizes are the same, or keep separate if different
    // headerFavoriteIcon: { 
    //     width: 24, 
    //     height: 24,
    // },
    contentContainer: { 
        flex: 1,
    },
    scrollContent: { 
        paddingHorizontal: 18, 
        paddingTop: 20, 
        paddingBottom: 20, 
    },
    datePickerContainer: { 
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10, 
        paddingHorizontal: 10,
        backgroundColor: '#FFFFFF', 
        borderRadius: 10,
        marginBottom: 20, 
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.10, 
        shadowRadius: 3,
        elevation: 2, 
        borderWidth: Platform.OS === 'android' ? 0.5 : 0,
        borderColor: Platform.OS === 'android' ? '#E0E0E0' : 'transparent',
    },
    dateArrowButton: {
        paddingHorizontal: 10, 
        paddingVertical: 5,
    },
    dateTextContainer: { 
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1, 
        justifyContent: 'center', 
    },
    dateIcon: {
        marginRight: 8,
        color: '#333333', 
    },
    dateText: {
        fontSize: 16,
        color: '#000000',
        fontWeight: '500',
    },
    imagePreviewContainer: { // Added for image preview
        alignItems: 'center',
        marginBottom: 20,
        position: 'relative',
        backgroundColor: '#F0F0F0',
        borderRadius: 12,
        padding: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    imagePreview: { // Added for image preview
        width: '100%',
        aspectRatio: 16/9,
        borderRadius: 8,
    },
    removeImageButton: { // Added for image preview
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        borderRadius: 15,
        padding: 3,
        margin: 5,
        zIndex: 1,
    },
    removeImageIcon: { // Added for image preview
        // Icon color is white
    },
    headlineInput: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: '#000000',
        paddingVertical: 15, 
        paddingHorizontal: 5, 
        marginBottom: 10, 
        borderBottomWidth: 0.5, 
        borderBottomColor: '#DCDCDC', 
        backgroundColor: 'transparent', 
    },
    memoryInput: { 
        fontSize: 16, 
        color: '#333333', 
        paddingVertical: 10, 
        paddingHorizontal: 5, 
        minHeight: 180, 
        lineHeight: 22, 
        textAlignVertical: 'top', 
        marginBottom: 25, 
        backgroundColor: 'transparent',
    },
    moodSelectorTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#3C3C43', 
        marginBottom: 15,
        textAlign: 'center',
    },
    moodSelector: {
        flexDirection: 'row',
        justifyContent: 'space-around', 
        alignItems: 'center',
        marginBottom: 30,
        paddingVertical: 10, 
        backgroundColor: '#FFFFFF', 
        borderRadius: 12,
        paddingHorizontal: 5, 
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2.5,
        elevation: 2,
    },
    moodButton: {
        width: 50, 
        height: 50,
        borderRadius: 25, 
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: Platform.OS === 'ios' ? 4 : 3, 
    },
    moodEmojiText: {
        fontSize: 24, 
    },
    saveButton: {
        backgroundColor: '#007AFF', 
        borderRadius: 8, 
        paddingVertical: 15,
        marginHorizontal: 18, 
        marginBottom: Platform.OS === 'ios' ? 20 : 25, 
        marginTop: 10,
        alignItems: 'center',
        shadowColor: '#007AFF', 
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 4,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600', 
    },
});

export default AddMemoryScreen;
