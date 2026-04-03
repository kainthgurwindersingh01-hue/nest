// src/screens/MobileInputScreen.tsx
import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App';

type MobileInputScreenProps = StackScreenProps<RootStackParamList, 'MobileInput'>;

const MobileInputScreen: React.FC<MobileInputScreenProps> = ({ navigation }) => {
    // State now stores only the 10-digit part of the mobile number
    const [tenDigitMobileNumber, setTenDigitMobileNumber] = useState('');

    const handleTenDigitChange = (text: string) => {
        // Allow only numeric input and limit to 10 characters
        const numericText = text.replace(/[^0-9]/g, '');
        if (numericText.length <= 10) {
            setTenDigitMobileNumber(numericText);
        }
    };

    const handleContinue = () => {
        // Validate the 10-digit part
        if (tenDigitMobileNumber.length !== 10) {
            Alert.alert(
                'Invalid Mobile Number',
                'Please enter all 10 digits of your mobile number.'
            );
            return;
        }
        // Indian mobile numbers typically start with 6, 7, 8, or 9
        if (!/^[6-9]/.test(tenDigitMobileNumber)) {
             Alert.alert(
                'Invalid Mobile Number',
                'The 10-digit mobile number must start with 6, 7, 8, or 9.'
            );
            return;
        }

        const fullMobileNumber = '+91' + tenDigitMobileNumber;
        console.log('Continue pressed with Mobile Number:', fullMobileNumber);
        navigation.navigate('VerifyMobile', { mobileNumber: fullMobileNumber });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoidingContainer}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
            >
                <ScrollView contentContainerStyle={styles.scrollViewContent}>
                    <View style={styles.container}>
                        <Text style={styles.title}>Let's get started!</Text>
                        <Text style={styles.subtitle}>
                            Input your Mobile number
                        </Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Mobile Number</Text>
                            <View style={styles.mobileInputWrapper}>
                                <Text style={styles.countryCodeText}>+91</Text>
                                <TextInput
                                    style={styles.mobileDigitsInput}
                                    placeholder="9XXXXXXXXX" // Placeholder for the 10 digits
                                    placeholderTextColor="#A0A0A0"
                                    value={tenDigitMobileNumber}
                                    onChangeText={handleTenDigitChange}
                                    keyboardType="number-pad" // Restrict to numbers
                                    maxLength={10} // Strictly 10 digits
                                    returnKeyType="done"
                                    onSubmitEditing={handleContinue}
                                />
                            </View>
                        </View>

                        <View style={styles.spacer} />

                        <TouchableOpacity
                            style={styles.continueButton}
                            onPress={handleContinue}>
                            <Text style={styles.continueButtonText}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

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
        paddingTop: 20,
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
        marginBottom: 40,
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
    mobileInputWrapper: { // New style for the wrapper
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        paddingHorizontal: 15, // Padding for the wrapper
    },
    countryCodeText: {
        fontSize: 16,
        color: '#000000',
        marginRight: 8, // Space between +91 and the input
        fontWeight: '500',
    },
    mobileDigitsInput: { // Style for the 10-digit input part
        flex: 1, // Take remaining space
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        fontSize: 16,
        color: '#000000',
        // No border or background needed here as wrapper has it
    },
    spacer: {
        flex: 1,
        minHeight: 20,
    },
    continueButton: {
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
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default MobileInputScreen;
