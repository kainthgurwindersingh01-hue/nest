// src/screens/MainDiaryScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
    Image,
    ScrollView,
    Platform,
    ActivityIndicator,
    Alert,
} from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from '../../App';
import type { MainAppTabParamList } from '../navigation/MainAppTabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { CompositeNavigationProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type MainDiaryScreenNavigationProp = CompositeNavigationProp<
  BottomTabScreenProps<MainAppTabParamList, 'Home'>['navigation'],
  StackNavigationProp<RootStackParamList>
>;

interface MainDiaryScreenProps {
  navigation: MainDiaryScreenNavigationProp;
  route: BottomTabScreenProps<MainAppTabParamList, 'Home'>['route'];
}

interface DiaryEntry {
    id: string;
    date: string;
    title: string;
    snippet: string;
    mood: string;
}

const MainDiaryScreen: React.FC<MainDiaryScreenProps> = ({ navigation, route }) => {
    const userName = route.params?.userName ?? "Gurwinder Singh";
    const [recentEntries] = useState<DiaryEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleMoodSelect = (moodEmoji: string) => {
        console.log('Mood selected:', moodEmoji);
    };
    const handleViewAll = () => {
        console.log('View All pressed');
    };

    const handleAddEntry = () => {
        console.log('Add new entry pressed');
        // Ensure 'AddEntry' is defined in RootStackParamList and App.tsx Stack.Navigator
        // If 'AddEntry' is the intended route for 'AddMemoryScreen.tsx'
        const parentNav = navigation.getParent<StackNavigationProp<RootStackParamList>>();
        if (parentNav) {
            // Check if 'AddEntry' route exists in your RootStackParamList in App.tsx
            // And ensure AddMemoryScreen is the component for 'AddEntry'
            parentNav.navigate('AddEntry');
        } else {
            // Fallback or direct navigation if structure is different
            // navigation.navigate('AddEntry');
            console.error("Could not get parent navigator to navigate to AddEntry screen");
            Alert.alert("Navigation Error", "Could not navigate to Add Entry screen.");
        }
    };

    // *** Updated handleNotification to navigate to "Notifications" screen ***
    const handleNotification = () => {
        console.log('Notification icon pressed, navigating to Notifications');
        // MainDiaryScreen is inside MainAppTabs (Tab.Navigator)
        // Notifications screen is in the parent Stack.Navigator
        // So we need to get the parent navigator to navigate to a screen in the stack
        const parentNav = navigation.getParent<StackNavigationProp<RootStackParamList>>();
        if (parentNav) {
            parentNav.navigate('Notifications');
        } else {
            console.error('Could not get parent navigator to navigate to Notifications screen');
            Alert.alert('Navigation Error', 'Could not navigate to Notifications screen.');
        }
    };
    // ********************************************************************

    const handleMenu = () => {
        console.log('Menu icon pressed');
    };

    const renderMoodEmoji = (moodValue: number) => {
        let color = '#FFD700';
        let emoji = '😐';
        switch (moodValue) {
            case 1: color = '#FFC1C1'; emoji = '😞'; break;
            case 2: color = '#FFDDA1'; emoji = '🙁'; break;
            case 3: color = '#FFFACD'; emoji = '😐'; break;
            case 4: color = '#DFF0D8'; emoji = '😊'; break;
            case 5: color = '#C8E6C9'; emoji = '😄'; break;
        }
        return (
            <TouchableOpacity key={moodValue} onPress={() => handleMoodSelect(emoji)} style={[styles.moodButton, { backgroundColor: color }]}>
                <Text style={styles.moodEmojiText}>{emoji}</Text>
            </TouchableOpacity>
        );
    };

    const renderRecentEntries = () => {
        if (isLoading) {
            return <ActivityIndicator size="large" color="#000000" style={styles.loadingIndicator} />;
        }
        if (recentEntries.length === 0) {
            return (
                <View style={styles.emptyStateContainer}>
                    <Text style={styles.emptyStateText}>No recent entries yet.</Text>
                    <Text style={styles.emptyStateSubText}>Tap the '+' button to add your first memory!</Text>
                </View>
            );
        }
        return recentEntries.map((entry) => (
            <TouchableOpacity key={entry.id} style={styles.entryCard} onPress={() => console.log("View entry:", entry.id)}>
                <View style={styles.entryHeader}>
                    <Text style={styles.entryMoodEmoji}>{entry.mood}</Text>
                    <View style={styles.dateChip}><Text style={styles.dateChipText}>{entry.date}</Text></View>
                    <TouchableOpacity style={styles.entryOptions} onPress={() => console.log("Options for entry:", entry.id)}>
                        <Icon name="ellipsis-horizontal" size={20} color="#666666" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.entryTitle}>{entry.title}</Text>
                <Text style={styles.entrySnippet} numberOfLines={2}>{entry.snippet}</Text>
            </TouchableOpacity>
        ));
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleMenu} style={styles.headerIconContainer}>
                        <Image source={require('../../assets/images/logo1.png')} style={styles.headerLogo} resizeMode="contain" />
                        <Text style={styles.headerTitle}>Nest</Text>
                    </TouchableOpacity>
                    {/* This TouchableOpacity now navigates to NotificationsScreen */}
                    <TouchableOpacity onPress={handleNotification} style={styles.headerIconContainer}>
                        <Image source={require('../../assets/icons/notification.png')} style={styles.notificationIcon} resizeMode="contain" />
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Welcome Card */}
                    <View style={styles.welcomeCard}>
                        <Text style={styles.greetingText}>Hello, {userName}</Text>
                        <Text style={styles.promptText}>How are you{'\n'}doing today?</Text>
                        <View style={styles.moodSelector}>
                            {[1, 2, 3, 4, 5].map(renderMoodEmoji)}
                        </View>
                    </View>

                    {/* Recently Added Section Header */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recently added</Text>
                        {recentEntries.length > 0 && (
                            <TouchableOpacity onPress={handleViewAll}>
                                <Text style={styles.viewAllText}>View All</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Render Entries or Empty State */}
                    {renderRecentEntries()}
                </ScrollView>

                {/* Floating Action Button */}
                <TouchableOpacity style={styles.fab} onPress={handleAddEntry}>
                    <Image source={require('../../assets/icons/fab1.png')} style={styles.fabIcon} resizeMode="contain" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

// Styles (ensure these are complete and correct from your original file)
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F8F8F8' },
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
        backgroundColor: '#FFFFFF',
        paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 5 : 40,
    },
    headerIconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 5,
    },
    headerLogo: {
        width: 24,
        height: 24,
        marginRight: 6,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000000',
    },
    notificationIcon: {
        width: 24,
        height: 24,
    },
    welcomeCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 20,
        marginHorizontal: 15,
        marginTop: 20,
        marginBottom: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    greetingText: {
        fontSize: 16,
        color: '#666666',
        marginBottom: 10,
    },
    promptText: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 20,
        lineHeight: 34,
    },
    moodSelector: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    moodButton: {
        width: 50,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#DDDDDD',
    },
    moodEmojiText: {
        fontSize: 28,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333333',
    },
    viewAllText: {
        fontSize: 14,
        color: '#007AFF',
        fontWeight: '500',
    },
    loadingIndicator: {
        marginTop: 50,
    },
    emptyStateContainer: {
        marginTop: 40,
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    emptyStateText: {
        fontSize: 16,
        color: '#666666',
        marginBottom: 10,
        fontWeight: '500',
    },
    emptyStateSubText: {
        fontSize: 14,
        color: '#888888',
        textAlign: 'center',
    },
    entryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 15,
        marginHorizontal: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
    },
    entryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    entryMoodEmoji: {
        fontSize: 18,
        marginRight: 8,
    },
    dateChip: {
        backgroundColor: '#00BCD4',
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
        overflow: 'hidden',
    },
    dateChipText: {
        fontSize: 12,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    entryOptions: {
        marginLeft: 'auto',
    },
    entryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 5,
    },
    entrySnippet: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
    },
    fab: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 30 : 20,
        right: 25,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 8,
    },
    fabIcon: {
        width: 60,
        height: 60,
    }
});

export default MainDiaryScreen;
