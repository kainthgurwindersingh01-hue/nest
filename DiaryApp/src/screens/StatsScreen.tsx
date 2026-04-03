// src/screens/StatsScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';

const StatsScreen = () => {
    const [selectedPeriod, setSelectedPeriod] = useState('Weekly');

    const handlePeriodSelect = (period: string) => {
        setSelectedPeriod(period);
        console.log(`Selected period: ${period}`);
        // TODO: Fetch data based on the selected period
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Nest</Text>
                    <TouchableOpacity style={styles.notificationButton}>
                        {/* Replace with your notification icon */}
                        <Text></Text>
                    </TouchableOpacity>
                </View>

                {/* Period Selector */}
                <View style={styles.periodSelector}>
                    <TouchableOpacity
                        style={[styles.periodButton, selectedPeriod === 'Weekly' && styles.periodButtonActive]}
                        onPress={() => handlePeriodSelect('Weekly')}
                    >
                        <Text style={[styles.periodText, selectedPeriod === 'Weekly' && styles.periodTextActive]}>Weekly</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodButton, selectedPeriod === 'Monthly' && styles.periodButtonActive]}
                        onPress={() => handlePeriodSelect('Monthly')}
                    >
                        <Text style={[styles.periodText, selectedPeriod === 'Monthly' && styles.periodTextActive]}>Monthly</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.periodButton, selectedPeriod === 'Yearly' && styles.periodButtonActive]}
                        onPress={() => handlePeriodSelect('Yearly')}
                    >
                        <Text style={[styles.periodText, selectedPeriod === 'Yearly' && styles.periodTextActive]}>Yearly</Text>
                    </TouchableOpacity>
                </View>

                {/* Chart Area */}
                <View style={styles.chartContainer}>
                    {/* Placeholder for Pie Chart */}
                    <View style={styles.pieChartPlaceholder}>
                        <Text>Pie Chart Placeholder</Text>
                        {/* You would render your pie chart component here */}
                    </View>

                    {/* Placeholder for Bar Chart */}
                    <View style={styles.barChartPlaceholder}>
                        <Text>Bar Chart Placeholder</Text>
                        {/* You would render your bar chart component here */}
                        <View style={styles.moodBars}>
                            {['😞', '🙁', '😐', '😊', '😄'].map((label) => (
                                <View key={label} style={styles.moodBar}>
                                    <View style={[styles.bar, { height: parseInt(label.split(' ')[1]) * 1.5 }]} />
                                    <Text style={styles.barLabel}>{label}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Floating Action Button (You might have this in your MainAppTabs) */}
                <TouchableOpacity style={styles.fab}>
                    <Text style={styles.fabText}>+</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    container: {
        flex: 1,
        padding: 15,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000000',
    },
    notificationButton: {
        padding: 10,
    },
    periodSelector: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
        padding: 5,
    },
    periodButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 6,
    },
    periodButtonActive: {
        backgroundColor: '#D0D0D0',
    },
    periodText: {
        fontSize: 16,
        color: '#333333',
    },
    periodTextActive: {
        fontWeight: 'bold',
    },
    chartContainer: {
        flex: 1,
    },
    pieChartPlaceholder: {
        backgroundColor: '#F8F8F8',
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    barChartPlaceholder: {
        backgroundColor: '#F8F8F8',
        borderRadius: 10,
        padding: 20,
    },
    moodBars: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        marginTop: 20,
    },
    moodBar: {
        alignItems: 'center',
    },
    bar: {
        backgroundColor: 'lightblue',
        width: 20,
        borderRadius: 5,
    },
    barLabel: {
        fontSize: 12,
        marginTop: 5,
    },
    fab: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#007AFF',
        borderRadius: 30,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fabText: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
    },
});

export default StatsScreen;