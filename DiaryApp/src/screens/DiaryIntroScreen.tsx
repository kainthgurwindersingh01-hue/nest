import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image, // Image component is now imported and used
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App';

// Get screen dimensions
const { width, height } = Dimensions.get('window');

type DiaryIntroScreenProps = StackScreenProps<RootStackParamList, 'DiaryIntro'>;

const DiaryIntroScreen: React.FC<DiaryIntroScreenProps> = ({ navigation }) => {

  // handleNextPress uses navigation.navigate to move to the next onboarding screen
  const handleNextPress = () => {
    console.log('Navigating from DiaryIntro to MoodGraph');
    // Navigate to the next screen defined in App.tsx
    navigation.navigate('MoodGraph'); // Ensure 'MoodGraph' is the correct name
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Set status bar style */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Header section with Logo and App Name */}
        <View style={styles.header}>
          {/* --- Header Image is now active --- */}
          <Image
             // Path to your small header logo icon
             // Make sure 'logo1.png' exists in assets/images
             source={require('../../assets/images/logo1.png')} // Using logo1.png for header
             style={styles.headerLogo}
             resizeMode="contain"
           />
          {/* App name - Corrected capitalization */}
          <Text style={styles.headerText}>Nest</Text>
        </View>

        {/* Illustration section */}
        <View style={styles.illustrationContainer}>
          {/* --- Illustration Image is now active --- */}
          <Image
            // Path to your 'Diary with lock' illustration
            // Make sure 'logo2.png' exists in assets/images
            source={require('../../assets/images/logo2.png')} // Using logo2.png for illustration
            style={styles.illustration}
            resizeMode="contain" // Scale the image while maintaining aspect ratio
          />
        </View>

        {/* Content section with Title and Subtitle */}
        <View style={styles.contentContainer}>
          <Text style={styles.title}>Nest with lock</Text>
          <Text style={styles.subtitle}>
            Store your memories in a{'\n'}safe and secure way!
          </Text>
        </View>

        {/* Footer section with Next Button and Pagination Dots */}
        <View style={styles.footer}>
          {/* Button triggers navigation to the next screen */}
          <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
          {/* Pagination dots indicating the current screen */}
          <View style={styles.paginationDots}>
            {/* Active dot for the first screen */}
            <View style={[styles.dot, styles.activeDot]} />
            {/* Inactive dots for subsequent screens (assuming 4 total) */}
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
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
    alignItems: 'center', // Center items horizontally
    justifyContent: 'space-between', // Distribute space between header, content, footer
    paddingHorizontal: 20, // Horizontal padding
    // Add top padding considering status bar height based on platform
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 10 : 30,
    paddingBottom: 40, // Bottom padding
  },
  header: {
    flexDirection: 'row', // Arrange items horizontally
    alignItems: 'center', // Align items vertically
    alignSelf: 'flex-start', // Align header to the left
    marginBottom: 20, // Space below the header
    paddingLeft: 10, // Padding inside the header
  },
  // Style for the header logo is now active
  headerLogo: {
    width: 35, // Logo width
    height: 35, // Logo height
    marginRight: 8, // Space between logo and text
  },
  headerText: {
    fontSize: 24, // App name font size
    fontWeight: 'bold', // Bold text
    color: '#000000', // Black color
    // marginLeft: 10, // Removed temporary margin
  },
  illustrationContainer: {
    flex: 1, // Allow container to take up available vertical space
    justifyContent: 'center', // Center illustration vertically
    alignItems: 'center', // Center illustration horizontally
    width: '100%', // Full width
    marginVertical: 20, // Vertical margin
  },
  // Style for the main illustration is now active
  illustration: {
    width: width * 0.75, // 75% of screen width
    height: height * 0.3, // 30% of screen height (adjust as needed)
  },
  contentContainer: {
    alignItems: 'center', // Center title and subtitle horizontally
    marginVertical: 30, // Vertical margin
    paddingHorizontal: 10, // Horizontal padding for text content
  },
  title: {
    fontSize: 26, // Title font size
    fontWeight: 'bold', // Bold text
    color: '#000000', // Black color
    marginBottom: 15, // Space below title
    textAlign: 'center', // Center align text
  },
  subtitle: {
    fontSize: 18, // Subtitle font size
    color: '#666666', // Grey color
    textAlign: 'center', // Center align text
    lineHeight: 24, // Line spacing
  },
  footer: {
    width: '100%', // Full width for footer elements
    alignItems: 'center', // Center button and dots horizontally
  },
  nextButton: {
    backgroundColor: '#000000', // Black button background
    paddingVertical: 15, // Vertical padding
    paddingHorizontal: 60, // Horizontal padding
    borderRadius: 12, // Rounded corners
    marginBottom: 30, // Space below button
    width: '85%', // Button width relative to container
    alignItems: 'center', // Center text inside button
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    // Android Shadow
    elevation: 4,
  },
  nextButtonText: {
    color: '#FFFFFF', // White button text
    fontSize: 18, // Text size
    fontWeight: 'bold', // Bold text
  },
  paginationDots: {
    flexDirection: 'row', // Arrange dots horizontally
    justifyContent: 'center', // Center dots container
  },
  dot: {
    width: 8, // Dot width
    height: 8, // Dot height
    borderRadius: 4, // Make it circular
    backgroundColor: '#CCCCCC', // Inactive dot color (light grey)
    marginHorizontal: 5, // Space between dots
  },
  activeDot: {
    backgroundColor: '#000000', // Active dot color (black)
  },
});

// Export the component for use in your app
export default DiaryIntroScreen;
