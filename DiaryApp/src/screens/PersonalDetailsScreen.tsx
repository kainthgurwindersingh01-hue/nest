// src/screens/PersonalDetailsScreen.tsx
import React, { useState, useLayoutEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    ScrollView,
    Alert,
    Platform,
    KeyboardAvoidingView,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App';
import Icon from 'react-native-vector-icons/Ionicons';

type Props = StackScreenProps<RootStackParamList, 'PersonalDetails'>;

const PersonalDetailsScreen: React.FC<Props> = ({ navigation }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: true,
            title: 'Settings',
            headerLeft: () => (
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                    <Icon name="arrow-back" size={24} color="#000000" />
                </TouchableOpacity>
            ),
            headerRight: () => null,
            headerTitleAlign: 'center',
            headerStyle: {
                backgroundColor: '#FFFFFF',
                elevation: 0,
                shadowOpacity: 0,
            },
            headerTitleStyle: {
                fontWeight: 'bold',
            },
        });
    }, [navigation]);

    const handleUpdate = () => {
        console.log('Update pressed:', { firstName, lastName, email, phoneNumber });
        Alert.alert('Profile Updated', 'Your details have been updated (Placeholder).');
        // navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoidingContainer}
                keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
            >
                <ScrollView contentContainerStyle={styles.scrollContainer}>
                    <View style={styles.container}>
                        <Text style={styles.pageTitle}>Personal details</Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Name</Text>
                            <TextInput
                                style={styles.input}
                                onChangeText={setFirstName}
                                placeholder="First Name"
                                autoComplete="name-given"
                                autoCapitalize="words"
                                value='Gurwinder'
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Last Name</Text>
                            <TextInput
                                style={[styles.input]}
                                onChangeText={setLastName}
                                placeholder="Last Name"
                                autoComplete="name-family"
                                autoCapitalize="words"
                                value='Singh'
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Email</Text>
                            <TextInput
                                style={styles.input}
                                
                                onChangeText={setEmail}
                                placeholder="Email Address"
                                keyboardType="email-address"
                                autoComplete="email"
                                autoCapitalize="none"
                                value='gurwindersingh082004@gmail.com'
                            />
                        </View>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Phone Number</Text>
                            <TextInput
                                style={styles.input}
                                
                                onChangeText={setPhoneNumber}
                                placeholder="Phone Number"
                                keyboardType="phone-pad"
                                autoComplete="tel"
                                value='9056920147'
                            />
                        </View>

                        <View style={styles.spacer} />

                        <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
                            <Text style={styles.updateButtonText}>Update</Text>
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
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    container: {
        flex: 1,
        padding: 20,
    },
    headerButton: {
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#000000',
    },
    inputContainer: {
        marginBottom: 25,
    },
    inputLabel: {
        fontSize: 14,
        color: '#666666',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        fontSize: 16,
        backgroundColor: '#FFFFFF',
        color: '#000000',
    },
    inputFocused: {
        borderColor: '#007AFF',
    },
    spacer: {
        flex: 1,
    },
    updateButton: {
        backgroundColor: '#000000',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    updateButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default PersonalDetailsScreen;
