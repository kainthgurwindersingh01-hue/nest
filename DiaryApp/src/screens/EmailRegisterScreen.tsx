// src/screens/EmailRegisterScreen.tsx
import React, { useState, useRef } from 'react'; // Added useRef
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Platform,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../../App'; // Adjust path if needed
import Icon from 'react-native-vector-icons/Ionicons'; // Import Icon

type EmailRegisterScreenProps = StackScreenProps<RootStackParamList, 'EmailRegister'>;

const EmailRegisterScreen: React.FC<EmailRegisterScreenProps> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false); // State for password visibility

    // Ref for focusing password input
    const passwordInputRef = useRef<TextInput>(null);

    const handleContinue = () => {
        // 1. Email Validation
        const emailParts = email.split('@');
        if (emailParts.length !== 2) {
            Alert.alert('Invalid Email', 'Email format must be username@gmail.com.');
            return;
        }
        const username = emailParts[0];
        const domain = emailParts[1];

        if (domain.toLowerCase() !== 'gmail.com') {
            Alert.alert('Invalid Email Domain', 'Email must use an @gmail.com address.');
            return;
        }

        if (username.length < 8 || username.length > 20) {
            Alert.alert('Invalid Email Username', 'Username (part before @) must be between 8 and 20 characters.');
            return;
        }

        // 2. Password Validation
        if (password.length < 8) {
            Alert.alert('Password Too Short', 'Password must be at least 8 characters long.');
            return;
        }
        const hasLetter = /[a-zA-Z]/.test(password);
        const hasDigit = /\d/.test(password);
        // Regex for common symbols. You can adjust this list.
        const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        if (!hasLetter || !hasDigit || !hasSymbol) {
            Alert.alert(
                'Weak Password',
                'Password must contain at least one letter, one digit, and one symbol (e.g., !@#$%).'
            );
            return;
        }

        console.log('Continue pressed with Email:', email, 'Password:', password);
        // TODO: Add actual registration logic (e.g., call API)
        navigation.navigate('MobileInput');
    };

    const handleLoginLink = () => {
        console.log('Login link pressed');
        Alert.alert('Navigate', 'Navigate to Login Screen (Not implemented)');
        // Example: navigation.navigate('Login');
    };

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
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
                    <View style={styles.container}>
                        <Text style={styles.title}>Let's get started!</Text>
                        <Text style={styles.subtitle}>
                            Input your Email Address & Password
                        </Text>

                        {/* Email Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="username@gmail.com"
                                placeholderTextColor="#A0A0A0"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoComplete="email"
                                returnKeyType="next"
                                onSubmitEditing={() => passwordInputRef.current?.focus()} // Focus password input
                            />
                        </View>

                        {/* Password Input */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Password</Text>
                            <View style={styles.passwordInputWrapper}>
                                <TextInput
                                    ref={passwordInputRef}
                                    style={styles.passwordInput} // Adjusted style
                                    placeholder="8+ characters, with letter, digit, symbol"
                                    placeholderTextColor="#A0A0A0"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword} // Toggle based on state
                                    autoCapitalize="none"
                                    autoComplete="password-new"
                                    returnKeyType="done"
                                    onSubmitEditing={handleContinue}
                                />
                                <TouchableOpacity onPress={toggleShowPassword} style={styles.eyeIcon}>
                                    <Icon
                                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                                        size={24}
                                        color="#666666"
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity onPress={handleLoginLink} style={styles.loginLinkContainer}>
                            <Text style={styles.loginLinkText}>
                                Already have an Account? <Text style={styles.loginLinkHighlight}>Login</Text>
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.spacer} />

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
        paddingTop: 20,
        paddingHorizontal: 24,
        paddingBottom: 20,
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
    },
    inputContainer: {
        marginBottom: 25,
        width: '100%',
    },
    inputLabel: {
        fontSize: 14,
        color: '#333333',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: { // Style for regular inputs like email
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        fontSize: 16,
        color: '#000000',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    passwordInputWrapper: { // Wrapper for password input and icon
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    passwordInput: { // TextInput specific for password (to allow icon placement)
        flex: 1, // Take available space
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 15 : 12,
        fontSize: 16,
        color: '#000000',
    },
    eyeIcon: {
        padding: 10, // Makes icon easier to tap
    },
    loginLinkContainer: {
        alignSelf: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    loginLinkText: {
        fontSize: 14,
        color: '#666666',
    },
    loginLinkHighlight: {
        color: '#000000',
        fontWeight: 'bold',
    },
    spacer: {
        flex: 1,
        minHeight: 20,
    },
    continueButton: {
        backgroundColor: '#000000',
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default EmailRegisterScreen;
