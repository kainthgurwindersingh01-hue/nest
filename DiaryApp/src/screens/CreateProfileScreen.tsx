// src/screens/CreateProfileScreen.tsx
import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Dimensions,
    Platform,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
} from 'react-native';
// If using TypeScript and you have your navigation types set up:
// import type { StackScreenProps } from '@react-navigation/stack';
// import type { RootStackParamList } from '../../App'; // Adjust this path

// *** 1. Import DateTimePicker and its event type ***
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App';

type CreateProfileScreenProps = StackScreenProps<RootStackParamList, 'CreateProfile'>;

const { width } = Dimensions.get('window');
const GENDER_OPTIONS = ["Male", "Female", "Other"];

const CreateProfileScreen: React.FC<CreateProfileScreenProps> = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    // *** 2. Re-add dateOfBirth and showDatePicker state ***
    const [dateOfBirth, setDateOfBirth] = useState<Date | undefined>(undefined);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [gender, setGender] = useState<string | undefined>(undefined);

    const handleFinishSetup = () => {
        const trimmedName = fullName.trim();
        if (!trimmedName) {
            Alert.alert('Incomplete Profile', 'Please enter your full name.');
            return;
        }
        // *** 3. Re-add dateOfBirth validation ***
        if (!dateOfBirth) {
            Alert.alert('Incomplete Profile', 'Please select your date of birth.');
            return;
        }
        if (!gender) {
            Alert.alert('Incomplete Profile', 'Please select your gender.');
            return;
        }

        console.log('Finishing setup with:');
        console.log('Full Name:', trimmedName);
        // *** 3. Re-add dateOfBirth logging ***
        if (dateOfBirth) { // Check if dateOfBirth is defined before calling toLocaleDateString
            console.log('Date of Birth:', dateOfBirth.toLocaleDateString());
        }
        console.log('Gender:', gender);

        // TODO: Save profile information (trimmedName, dateOfBirth, gender)
        // e.g., to AsyncStorage, a state management library, or an API.

        // Navigate to MainApp and reset navigation stack, passing userName
        navigation.reset({
            index: 0,
            routes: [{
                name: 'MainApp', // This should match the route name for MainDiaryScreen in your App.tsx
                params: { userName: trimmedName }, // Pass the full name as userName
            }],
        });
    };

    // *** 4. Re-add onDateChange and showDatepickerModal functions ***
    const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
        const currentDateValue = selectedDate || dateOfBirth;
        
        if (Platform.OS === 'android') {
            setShowDatePicker(false); // Always hide on Android after an action
        }

        if (event.type === "set" && currentDateValue) { // "set" means a date was selected
            setDateOfBirth(currentDateValue);
            if (Platform.OS === 'ios') { // For some iOS modes, might need explicit close
                setShowDatePicker(false);
            }
        } else if (event.type === "dismissed" && Platform.OS === 'ios') {
             setShowDatePicker(false); // Explicitly close if dismissed on iOS
        }
    };

    const showDatepickerModal = () => {
        setShowDatePicker(true);
    };
    // ---------------------------------------------------------------

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoidingContainer}
                keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0} // Adjust if header height is different
            >
                <ScrollView contentContainerStyle={styles.scrollViewContent}>
                    <View style={styles.container}>
                        <Text style={styles.title}>Complete Your Profile</Text>
                        <Text style={styles.subtitle}>
                            Just a few more details!
                        </Text>

                        {/* Full Name Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your full name"
                                placeholderTextColor="#A0A0A0"
                                value={fullName}
                                onChangeText={setFullName}
                                autoCapitalize="words"
                                autoComplete="name"
                                returnKeyType="next"
                            />
                        </View>

                        {/* *** 5. Re-add Date of Birth Input Section *** */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Date of Birth</Text>
                            <TouchableOpacity onPress={showDatepickerModal} style={styles.dateInput}>
                                <Text style={[styles.dateInputText, !dateOfBirth && styles.dateInputPlaceholder]}>
                                    {dateOfBirth ? dateOfBirth.toLocaleDateString() : "Select your birth date"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {/* -------------------------------------------- */}

                        {/* *** 5. Re-add DateTimePicker Modal *** */}
                        {showDatePicker && (
                            <DateTimePicker
                                testID="dateTimePicker"
                                value={dateOfBirth || new Date(2000, 0, 1)} // Provide a sensible default
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={onDateChange}
                                maximumDate={new Date(new Date().getFullYear() - 5, new Date().getMonth(), new Date().getDate())} // Example: User must be at least 5 years old
                                minimumDate={new Date(1900,0,1)} // Example minimum date
                            />
                        )}
                        {/* ----------------------------------- */}

                        {/* Gender Selection */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Gender</Text>
                            <View style={styles.genderOptionsContainer}>
                                {GENDER_OPTIONS.map((option) => (
                                    <TouchableOpacity
                                        key={option}
                                        style={[
                                            styles.genderButton,
                                            gender === option && styles.genderButtonSelected,
                                        ]}
                                        onPress={() => setGender(option)}
                                    >
                                        <Text
                                            style={[
                                                styles.genderButtonText,
                                                gender === option && styles.genderButtonTextSelected,
                                            ]}
                                        >
                                            {option}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.spacer} />

                        {/* Finish Button */}
                        <TouchableOpacity
                            style={styles.finishButton}
                            onPress={handleFinishSetup}>
                            <Text style={styles.finishButtonText}>Finish Setup</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

// --- Styles ---
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    keyboardAvoidingContainer: {
        flex: 1,
    },
    scrollViewContent: {
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 24,
        paddingBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#666666',
        marginBottom: 30,
        textAlign: 'center',
    },
    inputContainer: {
        marginBottom: 25,
        width: '100%',
    },
    inputLabel: {
        fontSize: 14,
        color: '#333333',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        fontSize: 16,
        color: '#000000',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    // *** 6. Re-add Styles for Date Input ***
    dateInput: {
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        justifyContent: 'center',
    },
    dateInputText: {
        fontSize: 16,
        color: '#000000',
    },
    dateInputPlaceholder: {
        color: '#A0A0A0',
    },
    // --------------------------------------
    genderOptionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    genderButton: {
        minWidth: width * 0.25,
        backgroundColor: '#F0F0F0',
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        alignItems: 'center',
        marginHorizontal: 4,
    },
    genderButtonSelected: {
        backgroundColor: '#000000',
        borderColor: '#000000',
    },
    genderButtonText: {
        fontSize: 14,
        color: '#333333',
        fontWeight: '500',
    },
    genderButtonTextSelected: {
        color: '#FFFFFF',
    },
    spacer: {
        flex: 1,
        minHeight: 20,
    },
    finishButton: {
        backgroundColor: '#000000',
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    finishButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default CreateProfileScreen;
