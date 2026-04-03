// src/screens/SettingsScreen.tsx
import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    ScrollView,
    Image,
    Alert,
} from 'react-native';
// Import navigation types
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainAppTabParamList } from '../navigation/MainAppTabs'; // Adjust path if MainAppTabs is elsewhere
import type { RootStackParamList } from '../../App'; // Adjust path if App.tsx is elsewhere
import { CommonActions } from '@react-navigation/native'; // Import CommonActions
import type { StackNavigationProp } from '@react-navigation/stack'; // For typing the parent navigator

import Icon from 'react-native-vector-icons/Ionicons';

// Corrected Navigation Prop Type for SettingsScreen (it's a screen in the BottomTabNavigator)
type SettingsScreenProps = BottomTabScreenProps<MainAppTabParamList, 'Settings'>;

interface SettingsItemProps {
    label: string;
    iconName: string;
    onPress?: () => void;
    isLastInSection?: boolean;
}

const SettingsItem: React.FC<SettingsItemProps> = ({ label, iconName, onPress, isLastInSection }) => (
    <TouchableOpacity style={[styles.itemContainer, isLastInSection && styles.itemContainerLast]} onPress={onPress}>
        <Text style={styles.itemLabel}>{label}</Text>
        <Icon name={iconName} size={24} color="#8E8E93" />
    </TouchableOpacity>
);

interface SettingsSectionProps {
    title: string;
    items: Omit<SettingsItemProps, 'isLastInSection'>[];
}

const SettingsSection: React.FC<SettingsSectionProps> = ({ title, items }) => (
    <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
        <View style={styles.itemsGroup}>
            {items.map((item, index) => (
                <SettingsItem
                    key={item.label}
                    {...item}
                    isLastInSection={index === items.length - 1}
                />
            ))}
        </View>
    </View>
);

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {

    const handlePersonalDetails = () => {
        console.log('Personal Details pressed - Navigating...');
        // To navigate to a screen in the parent StackNavigator:
        const parentStackNavigation = navigation.getParent<StackNavigationProp<RootStackParamList>>();
        parentStackNavigation?.navigate('PersonalDetails');
    };

    const handleNotifications = () => {
        console.log('Notifications pressed - Navigating to Notifications Settings...');
        const parentStackNavigation = navigation.getParent<StackNavigationProp<RootStackParamList>>();
        parentStackNavigation?.navigate('Notifications'); // Ensure 'Notifications' is the correct name in RootStack
    };

    const handleLocationSettings = () => console.log('Location Settings pressed');
    const handleHelp = () => console.log('Help pressed');

    // Handle Logout with confirmation and navigation reset
    const handleLogout = () => {
        console.log('Logout button pressed, showing confirmation...');
        Alert.alert(
            'Confirm Logout',
            'Are you sure you want to logout?',
            [
                {
                    text: 'Cancel',
                    onPress: () => console.log('Logout Canceled'),
                    style: 'cancel'
                },
                {
                    text: 'Yes, Logout',
                    onPress: () => {
                        console.log('Logout Confirmed - Resetting Navigation');
                        // TODO: Clear any stored user tokens or session data here.

                        // Get the parent StackNavigator to reset it
                        const parentStackNavigation = navigation.getParent<StackNavigationProp<RootStackParamList>>();
                        if (parentStackNavigation) {
                            parentStackNavigation.dispatch(
                                CommonActions.reset({
                                    index: 0,
                                    routes: [{ name: 'Splash' }], // Go back to the very first screen in the Stack
                                })
                            );
                        } else {
                            console.error('Could not get parent StackNavigator to reset.');
                            // Fallback: This would reset the TabNavigator, which is not the desired full logout.
                            // navigation.dispatch(
                            //   CommonActions.reset({
                            //     index: 0,
                            //     routes: [{ name: 'Home' }], // Or another default tab
                            //   })
                            // );
                        }
                    },
                    style: 'destructive'
                }
            ],
            { cancelable: true }
        );
    };

    const accountItems: Omit<SettingsItemProps, 'isLastInSection'>[] = [
        { label: 'Personal details', iconName: 'person-circle-outline', onPress: handlePersonalDetails },
    ];

    const permissionsItems: Omit<SettingsItemProps, 'isLastInSection'>[] = [
        { label: 'Notifications', iconName: 'notifications-outline', onPress: handleNotifications },
        { label: 'Location settings', iconName: 'location-outline', onPress: handleLocationSettings },
    ];

    const otherItems: Omit<SettingsItemProps, 'isLastInSection'>[] = [
        { label: 'Help', iconName: 'help-circle-outline', onPress: handleHelp },
        { label: 'Logout', iconName: 'log-out-outline', onPress: handleLogout },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F8F8F8" />
            {/* Custom Header for Settings Screen with Logo */}
            <View style={styles.header}>
                {/* Ensure this path points to your logo image */}
                <Image source={require('../../assets/images/logo1.png')} style={styles.headerLogo} resizeMode="contain" />
                <Text style={styles.headerTitle}>Nest</Text>
                {/* Placeholder View for balance */}
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <SettingsSection title="Account" items={accountItems} />
                <SettingsSection title="Permissions" items={permissionsItems} />
                {/* Security Section is removed as per your previous code */}
                <SettingsSection title="Other" items={otherItems} />
            </ScrollView>
        </SafeAreaView>
    );
};

// Styles
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8F8F8',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between', // Balances logo, title, placeholder
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        backgroundColor: '#FFFFFF',
    },
    headerLogo: {
        width: 24, // Adjust size as needed
        height: 24,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
    },
    headerSpacer: {
        width: 24,
    },
    scrollContainer: {
        paddingBottom: 20,
    },
    sectionContainer: {
        marginTop: 20,
        marginHorizontal: 15,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666666',
        marginBottom: 8,
        paddingLeft: 15,
        textTransform: 'uppercase',
    },
    itemsGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E0E0E0',
    },
    itemContainerLast: {
        borderBottomWidth: 0,
    },
    itemLabel: {
        fontSize: 16,
        color: '#000000',
    },
});

export default SettingsScreen;
