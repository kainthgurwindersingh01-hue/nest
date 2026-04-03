// src/screens/VerifyMobileScreen.tsx
import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput, // Import TextInput
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  Alert, // For simple alerts
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
// Adjust path if your App.tsx is not in the parent directory of src/
import type { RootStackParamList } from '../../App';

// Define props type using StackScreenProps and RootStackParamList
type VerifyMobileScreenProps = StackScreenProps<RootStackParamList, 'VerifyMobile'>;

// Define the component using React.FC for TypeScript props
const VerifyMobileScreen: React.FC<VerifyMobileScreenProps> = ({ navigation }) => {
  // State for the 4 digits of the OTP code
  const [otp, setOtp] = useState(['', '', '', '']);
  // Refs to manage focus between inputs
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // Function to handle changes in OTP input fields
  const handleOtpChange = (text: string, index: number) => {
    // Allow only digits and limit to 1 character
    const digits = text.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = digits.slice(-1); // Keep only the last digit entered
    setOtp(newOtp);

    // Move focus to the next input if a digit is entered
    if (digits && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Function to handle backspace/delete key
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      // If the current input is empty and backspace is pressed, move focus to the previous input
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      // Clear the current input (already handled by onChangeText, but ensures consistency)
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  // Placeholder function for the "Continue" button
  const handleContinue = () => {
    const enteredOtp = otp.join('');
    // Basic validation
    if (enteredOtp.length !== 4) {
      Alert.alert('Error', 'Please enter the complete 4-digit code.');
      return;
    }

    console.log('Continue pressed with OTP:', enteredOtp);
    // TODO: Add OTP verification logic (e.g., call API)

    // --- On successful verification, navigate to CreateProfile ---
    // Alert.alert('Success', 'OTP Verified (Placeholder) - Navigate to next step.'); // Removed alert
    navigation.navigate('CreateProfile'); // <-- NAVIGATE TO CreateProfile SCREEN
    // --- End Navigation Change ---
  };

  // Placeholder function for the "Resend Code" link
  const handleResendCode = () => {
    console.log('Resend Code pressed');
    // TODO: Add logic to request OTP resend
    Alert.alert('Info', 'Resend Code (Not implemented)');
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
          {/* Header is handled by App.tsx options */}
          <View style={styles.container}>
            <Text style={styles.title}>Verify is that you?</Text>
            <Text style={styles.subtitle}>
              One more step, please check your{'\n'}verification code on your mobile
            </Text>

            {/* OTP Input Boxes */}
            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)} // Handle backspace
                  keyboardType="number-pad" // Use numeric keyboard
                  maxLength={1} // Limit input to one digit
                  textAlign="center" // Center the digit
                  selectTextOnFocus={true} // Select existing digit on focus
                />
              ))}
            </View>

            {/* Resend Code Link */}
            <TouchableOpacity onPress={handleResendCode} style={styles.resendLinkContainer}>
              <Text style={styles.resendLinkText}>
                Don't Receive the verification code? <Text style={styles.resendLinkHighlight}>Resend Code</Text>
              </Text>
            </TouchableOpacity>

            {/* Spacer */}
            <View style={styles.spacer} />

            {/* Continue Button */}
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

// Styles for the component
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
    paddingTop: 20, // Space below header (if shown by navigator)
    paddingHorizontal: 24,
    paddingBottom: 20,
    alignItems: 'center', // Center items like OTP boxes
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
    lineHeight: 22,
  },
  otpContainer: {
    flexDirection: 'row', // Arrange boxes horizontally
    justifyContent: 'space-between', // Distribute space between boxes
    width: '80%', // Adjust width as needed
    marginBottom: 30, // Space below OTP boxes
  },
  otpInput: {
    backgroundColor: '#F0F0F0', // Light grey background
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: 60, // Adjust size of boxes
    height: 60, // Adjust size of boxes
    fontSize: 24, // Larger font for OTP digits
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center', // Center text horizontally
    // textAlignVertical: 'center', // Center text vertically (Android might need this)
  },
  resendLinkContainer: {
    alignSelf: 'center', // Center the link
    marginTop: 10,
    marginBottom: 20,
  },
  resendLinkText: {
    fontSize: 14,
    color: '#666666',
  },
  resendLinkHighlight: {
    color: '#000000', // Or your app's primary color
    fontWeight: 'bold',
  },
  spacer: {
    flex: 1, // Pushes the button towards the bottom
    minHeight: 20,
  },
  continueButton: {
    backgroundColor: '#000000', // Black button
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center', // Center text inside button
    width: '100%', // Make button full width relative to padding
    // Add shadow/elevation if desired
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  continueButtonText: {
    color: '#FFFFFF', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default VerifyMobileScreen;
