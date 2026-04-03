// src/screens/RegisterScreen.tsx
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image, // Keep Image import if using icons
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
// Adjust path if your App.tsx is not in the parent directory of src/
import type { RootStackParamList } from '../../App';

// Define props type using StackScreenProps and RootStackParamList
type RegisterScreenProps = StackScreenProps<RootStackParamList, 'Register'>;

// Define the component using React.FC for TypeScript props
const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  // Placeholder functions for button presses
  const handleFacebookLogin = () => {
    console.log('Continue with Facebook pressed');
    // TODO: Add Facebook login logic here
  };

  const handleGoogleLogin = () => {
    console.log('Continue with Google pressed');
    // TODO: Add Google login logic here
  };

  const handleAppleLogin = () => {
    console.log('Continue with Apple pressed');
    // TODO: Add Apple login logic here
  };

  const handleUseEmail = () => {
    console.log('Attempting to navigate to EmailRegister...');
    navigation.navigate('EmailRegister');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header is shown via App.tsx options */}
      <View style={styles.container}>
        <Text style={styles.title}>Let's get started!</Text>
        <Text style={styles.subtitle}>
          Input your Email Address & Password
        </Text>

        {/* Social Login Buttons */}
        <TouchableOpacity
          style={[styles.button, styles.facebookButton]}
          onPress={handleFacebookLogin}>
          {/* Ensure 'facebook.png' exists in '../../assets/icons/' */}
          <Image source={require('../../assets/icons/facebook.png')} style={styles.icon} resizeMode="contain"/>
          <Text style={[styles.buttonText, styles.facebookButtonText]}>
            Continue with Facebook
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.googleButton]}
          onPress={handleGoogleLogin}>
           {/* Ensure 'google.png' exists in '../../assets/icons/' */}
          <Image source={require('../../assets/icons/google.png')} style={styles.icon} resizeMode="contain"/>
          <Text style={styles.buttonText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.appleButton]}
          onPress={handleAppleLogin}>
           {/* Ensure 'apple.png' exists in '../../assets/icons/' */}
          <Image source={require('../../assets/icons/apple.png')} style={styles.icon} resizeMode="contain"/>
          <Text style={[styles.buttonText, styles.appleButtonText]}>
            Continue with Apple
          </Text>
        </TouchableOpacity>

        {/* --- CORRECTED SEPARATOR AND TAP AREA --- */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          {/* Wrap the actual Text in TouchableOpacity */}
          <TouchableOpacity onPress={handleUseEmail} style={styles.useEmailLink}>
            <Text style={styles.separatorText}>Or Use Email</Text>
          </TouchableOpacity>
          <View style={styles.separatorLine} />
        </View>
        {/* --- END CORRECTION --- */}

        {/* Removed the old absolutely positioned TouchableOpacity */}

      </View>
    </SafeAreaView>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40, // Adjust as needed if not using stack header title
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 40, // Space before buttons
    textAlign: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    position: 'relative',
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    borderColor: '#1877F2',
    justifyContent: 'center',
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  appleButton: {
    backgroundColor: '#000000',
    borderColor: '#000000',
    justifyContent: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    position: 'absolute',
    left: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
  },
  facebookButtonText: {
    color: '#FFFFFF',
  },
  appleButtonText: {
    color: '#FFFFFF',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDDDDD',
  },
  useEmailLink: { // Style for the touchable area around the text
    paddingHorizontal: 15, // Add padding to make tapping easier
    paddingVertical: 5,   // Add padding to make tapping easier
  },
  separatorText: {
    // marginHorizontal removed, padding is on the TouchableOpacity now
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  // useEmailTouchable style removed
});

export default RegisterScreen;
