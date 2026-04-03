import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image, // Image component is now imported and used
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App';

// Get screen dimensions
const { width } = Dimensions.get('window');

type SplashScreenProps = StackScreenProps<RootStackParamList, 'Splash'>;

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {

  // useEffect hook to demonstrate the timer
  React.useEffect(() => {
    // Set a timer for 2.5 seconds (2500 milliseconds)
    const timer = setTimeout(() => {
      console.log('Splash screen timer finished. (Navigation is commented out)');
      // --- Navigation is commented out because other screens don't exist ---
      
      navigation.reset({
        index: 0,
        routes: [{ name: 'DiaryIntro' }], // DiaryIntro doesn't exist yet
      });
      // --------------------------------------------------------------------
    }, 2500); // Adjust delay as needed

    // Clear the timer if the component unmounts before the timer finishes
    return () => clearTimeout(timer);
  }, [navigation]); // Dependency array includes navigation

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Set status bar style for light background */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Logo and Text Container */}
        <View style={styles.logoContainer}>
          {/* --- Image component is now active --- */}
          {/* --- IMPORTANT: Make sure this path is correct! --- */}
          <Image
            // Replace with the correct path to your logo file
            source={require('../../assets/images/logo1.png')}
            style={styles.logo}
            resizeMode="contain" // Scales the image nicely
          />
          {/* App name text */}
          <Text style={styles.appName}>Nest</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  safeArea: {
    flex: 1, // Take up all available space
    backgroundColor: '#FFFFFF', // White background
  },
  container: {
    flex: 1, // Take up all available space within SafeAreaView
    justifyContent: 'center', // Center content vertically
    alignItems: 'center', // Center content horizontally
    paddingHorizontal: 20, // Horizontal padding
  },
  logoContainer: {
    flexDirection: 'row', // Arrange logo and text horizontally
    alignItems: 'center', // Align items vertically in the center
  },
  logo: {
    // Style for the logo image
    width: width * 0.15, // Adjust size as needed
    height: width * 0.15, // Adjust size as needed
    marginRight: 10, // Add space between logo and text
  },
  appName: {
    fontSize: 36, // Font size for "diary"
    fontWeight: 'bold', // Bold text
    color: '#000000', // Black color
  },
});

// Export the component for use in your app's navigation
export default SplashScreen;
