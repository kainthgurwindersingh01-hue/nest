/**
 * App component with onboarding, registration, and main app navigation.
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';

import SplashScreen from './src/screens/SplashScreen';
import DiaryIntroScreen from './src/screens/DiaryIntroScreen';
import MoodGraphScreen from './src/screens/MoodGraphScreen';
import SearchDiaryScreen from './src/screens/SearchDiaryScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import EmailRegisterScreen from './src/screens/EmailRegisterScreen';
import MobileInputScreen from './src/screens/MobileInputScreen';
import VerifyMobileScreen from './src/screens/VerifyMobileScreen';
import CreateProfileScreen from './src/screens/CreateProfileScreen';
import MainAppTabs, { MainAppTabParamList } from './src/navigation/MainAppTabs';
import AddMemoryScreen from './src/screens/AddMemoryScreen';
import PersonalDetailsScreen from './src/screens/PersonalDetailsScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';

export type RootStackParamList = {
    Splash: undefined;
    DiaryIntro: undefined;
    MoodGraph: undefined;
    SearchDiary: undefined;
    Register: undefined;
    EmailRegister: undefined;
    MobileInput: undefined;
    VerifyMobile: { mobileNumber: string };
    CreateProfile: undefined;
    MainApp: { userName: string };
    AddEntry: undefined;
    PersonalDetails: undefined;
    Notifications: undefined;
    PinSetupScreen: undefined;
};

export type RootTabParamList = MainAppTabParamList;

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
    return (
        <NavigationContainer>
            <StatusBar barStyle="dark-content" />
            <Stack.Navigator
                initialRouteName="Splash"
                screenOptions={{
                    headerShown: false,
                    headerShadowVisible: false,
                    headerStyle: { backgroundColor: '#FFFFFF' },
                    headerTitleAlign: 'center',
                    headerTintColor: '#000000',
                }}
            >
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="DiaryIntro" component={DiaryIntroScreen} />
                <Stack.Screen name="MoodGraph" component={MoodGraphScreen} />
                <Stack.Screen name="SearchDiary" component={SearchDiaryScreen} />

                <Stack.Screen
                    name="Register"
                    component={RegisterScreen}
                    options={{ headerShown: true, title: 'Register' }}
                />
                <Stack.Screen
                    name="EmailRegister"
                    component={EmailRegisterScreen}
                    options={{ headerShown: true, title: 'Register' }}
                />
                <Stack.Screen
                    name="MobileInput"
                    component={MobileInputScreen}
                    options={{ headerShown: true, title: 'Register' }}
                />
                <Stack.Screen
                    name="VerifyMobile"
                    component={VerifyMobileScreen}
                    options={{ headerShown: true, title: 'Register' }}
                />
                <Stack.Screen
                    name="CreateProfile"
                    component={CreateProfileScreen}
                    options={{ headerShown: true, title: 'Create Profile' }}
                />
                <Stack.Screen name="MainApp" component={MainAppTabs} />
                <Stack.Screen
                    name="AddEntry"
                    component={AddMemoryScreen}
                    options={{ headerShown: true, title: 'Add Memory' }}
                />
                <Stack.Screen
                    name="PersonalDetails"
                    component={PersonalDetailsScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Notifications"
                    component={NotificationsScreen}
                    options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
