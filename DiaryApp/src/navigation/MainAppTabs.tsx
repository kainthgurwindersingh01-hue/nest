// src/navigation/MainAppTabs.tsx
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { StackScreenProps } from '@react-navigation/stack';

// Import your screens
import MainDiaryScreen from '../screens/MainDiaryScreen';
import StatsScreen from '../screens/StatsScreen';
import CalendarScreen from '../screens/CalendarScreen';
import SettingsScreen from '../screens/SettingsScreen';
import type { RootStackParamList } from '../../App';

// Define Param List
export type MainAppTabParamList = {
    Home: { userName?: string };
    Stats: undefined;
    Calendar: undefined;
    Settings: undefined;
};

const Tab = createBottomTabNavigator<MainAppTabParamList>();

type MainAppTabsProps = StackScreenProps<RootStackParamList, 'MainApp'>;

const MainAppTabs: React.FC<MainAppTabsProps> = ({ route }) => {
    const userName = route.params?.userName;

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: () => {
                    let iconSource;

                    if (route.name === 'Home') {
                        iconSource = require('../../assets/icons/home.png');
                    } else if (route.name === 'Stats') {
                        iconSource = require('../../assets/icons/graph.png');
                    } else if (route.name === 'Calendar') {
                        iconSource = require('../../assets/icons/calender.png');
                    } else if (route.name === 'Settings') {
                        iconSource = require('../../assets/icons/setting.png');
                    } else {
                        return null;
                    }

                    return (
                        <Image
                            source={iconSource}
                            style={styles.tabIcon}
                            resizeMode="contain"
                        />
                    );
                },
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#E0E0E0',
                    borderTopWidth: 1,
                },
                tabBarShowLabel: false,
            })}
        >
            <Tab.Screen
                name="Home"
                component={MainDiaryScreen}
                initialParams={{ userName }}
            />
            <Tab.Screen name="Stats" component={StatsScreen} />
            <Tab.Screen name="Calendar" component={CalendarScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabIcon: {
        width: 24,
        height: 24,
    }
});

export default MainAppTabs;
