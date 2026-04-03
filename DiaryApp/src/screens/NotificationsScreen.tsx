// src/screens/NotificationsScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Switch,
    Platform,
    StatusBar,
} from 'react-native';
// If using TypeScript and you have your navigation types set up:
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App'; // Adjust path if App.tsx is in a different directory
import Icon from 'react-native-vector-icons/Ionicons'; // Using Ionicons for the back arrow

// Define props type if using TypeScript
// Make sure 'Notifications' matches the name in RootStackParamList
type NotificationsScreenProps = StackScreenProps<RootStackParamList, 'Notifications'>;

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ navigation }) => {
    const [memoryReminderEnabled, setMemoryReminderEnabled] = useState(true); // Default state

    const toggleMemoryReminder = () => {
        setMemoryReminderEnabled(previousState => !previousState);
        // TODO: Add logic here to save the preference and schedule/cancel notifications
        console.log('Memory Reminder Toggled:', !memoryReminderEnabled);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            {/* Custom Header for this screen */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="arrow-back" size={28} color="#000000" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 28 }} /> {/* Spacer to balance the title */}
            </View>

            <View style={styles.container}>
                <Text style={styles.mainTitle}>Notifications</Text>

                <View style={styles.optionRow}>
                    <View style={styles.optionTextContainer}>
                        <Text style={styles.optionTitle}>Memory reminder</Text>
                        <Text style={styles.optionSubtitle}>Remind me to add daily memories</Text>
                    </View>
                    <Switch
                        trackColor={{ false: "#E9E9EA", true: "#34C759" }} // iOS style colors
                        thumbColor={Platform.OS === 'android' ? (memoryReminderEnabled ? "#FFFFFF" : "#FFFFFF") : "#FFFFFF"}
                        ios_backgroundColor="#E9E9EA"
                        onValueChange={toggleMemoryReminder}
                        value={memoryReminderEnabled}
                        style={Platform.OS === 'android' ? styles.androidSwitch : {}}
                    />
                </View>
                {/* You can add more notification options here */}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF', // White background for the whole screen
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', // Distributes space for centering title with back button
        paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 0, // Adjust for Android status bar
        paddingVertical: 12,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#EFEFF4', // Light border for separation
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        padding: 5, // Increase tappable area
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600', // Semibold, common for iOS headers
        color: '#000000',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    mainTitle: {
        fontSize: 30, // Larger title as per screenshot
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 30, // Space below the main title
    },
    optionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        backgroundColor: '#FFFFFF', // Ensure background is white if rows are distinct
    },
    optionTextContainer: {
        flex: 1, // Allow text to take available space before switch
        marginRight: 10,
    },
    optionTitle: {
        fontSize: 17,
        color: '#000000',
    },
    optionSubtitle: {
        fontSize: 14,
        color: '#8E8E93', // iOS secondary text color
        marginTop: 2,
    },
    androidSwitch: { // Specific style for Android switch if needed for alignment/sizing
        transform: Platform.OS === 'android' ? [{ scaleX: 1.1 }, { scaleY: 1.1 }] : [],
    }
});

export default NotificationsScreen;
