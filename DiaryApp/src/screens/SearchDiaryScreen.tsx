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
// Import navigation types
import type { StackScreenProps } from '@react-navigation/stack';
// Adjust the path to your App.tsx or types definition file if needed
import type { RootStackParamList } from '../../App';

// Get screen dimensions
const { width, height } = Dimensions.get('window');

// Define props type using StackScreenProps and RootStackParamList
type SearchDiaryScreenProps = StackScreenProps<RootStackParamList, 'SearchDiary'>;

// Component definition - receives 'navigation' prop from the navigator
const SearchDiaryScreen: React.FC<SearchDiaryScreenProps> = ({ navigation }) => { // Added React.FC and props type

  // handleNextPress uses navigation.navigate to move to the next screen
  const handleNextPress = () => {
    // --- CORRECTED NAVIGATION TARGET ---
    console.log('Navigating from SearchDiary to Register'); // Updated log message
    // Navigate to the Register screen defined in App.tsx
    navigation.navigate('Register'); // <-- CORRECTED this line
    // --- END CORRECTION ---
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Set status bar style */}
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        {/* Header section */}
        <View style={styles.header}>
           {/* --- Header Image --- */}
           <Image
             // Make sure 'logo1.png' exists in assets/images
             source={require('../../assets/images/logo1.png')} // Use the same logo as previous screens
             style={styles.headerLogo}
             resizeMode="contain"
           />
           {/* App name */}
           <Text style={styles.headerText}>Nest</Text>
        </View>

        {/* Illustration section for Search Diary */}
        <View style={styles.illustrationContainer}>
           {/* --- Illustration Image --- */}
           <Image
             // Replace with the actual path to your 'Search diary' illustration
             // Make sure 'logo4.png' exists in assets/images
             source={require('../../assets/images/logo4.png')} // Example path - UPDATE THIS
             style={styles.illustration}
             resizeMode="contain" // Scale the image while maintaining aspect ratio
           />
        </View>

        {/* Content section */}
        <View style={styles.contentContainer}>
           <Text style={styles.title}>Search Nest</Text>
           <Text style={styles.subtitle}>
             Effortlessly search your diary to{'\n'}relive a particular memory!
           </Text>
        </View>

        {/* Footer section */}
        <View style={styles.footer}>
           {/* Button now triggers navigation */}
           <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
             <Text style={styles.nextButtonText}>Next</Text>
           </TouchableOpacity>
           {/* Pagination dots - third dot is active */}
           <View style={styles.paginationDots}>
             <View style={styles.dot} />
             <View style={styles.dot} />
             <View style={[styles.dot, styles.activeDot]} />
             <View style={styles.dot} />
           </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Styles for the component (remain the same)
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
  illustration: { // Style for your actual illustration image
     width: width * 0.75,
     height: height * 0.3, // Adjust height if needed
  },
  contentContainer: {
    alignItems: 'center', // Center title and subtitle horizontally
    marginVertical: 30, // Vertical margin
    paddingHorizontal: 15, // Horizontal padding for text content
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
export default SearchDiaryScreen;
