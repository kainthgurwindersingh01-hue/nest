// src/screens/CalendarScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

// --- Style Constants ---
// Padding inside the main calendar container card
const CALENDAR_CARD_PADDING = 10;
// Margin for the calendar card itself from the screen edges
const CALENDAR_CARD_MARGIN = 15;

// Calculate available width for the calendar content (days and labels)
// Screen width - (2 * card margin) - (2 * card padding)
const calendarContentWidth = screenWidth - (2 * CALENDAR_CARD_MARGIN) - (2 * CALENDAR_CARD_PADDING);

// Width for each column (for day labels or day cells)
const columnCellWidth = calendarContentWidth / 7;

// Define a size for the interactive (circular) part of the day cell
// It's a portion of the column width, capped at a max size for aesthetics
const dayButtonSize = Math.floor(Math.min(columnCellWidth * 0.8, 42));


const CalendarScreen = () => {
    // Get current date from the user's device
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth(); // 0-indexed (0 for January, 11 for December)
    const currentDate = today.getDate();

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const dayShortNames = ["S", "M", "T", "W", "T", "F", "S"];

    // Determine the first day of the current month (0 for Sunday, 1 for Monday, ..., 6 for Saturday)
    const firstDayOfMonthOffset = new Date(currentYear, currentMonth, 1).getDay();
    // Determine the total number of days in the current month
    const daysInCurrentMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // --- Render Functions ---

    const renderCalendarHeader = () => (
        <View style={styles.calendarHeader}>
            <Text style={styles.calendarHeaderText}>
                {`${monthNames[currentMonth]} ${currentYear}`}
            </Text>
        </View>
    );

    const renderDayLabels = () => (
        <View style={styles.dayLabelsContainer}>
            {dayShortNames.map(dayName => (
                <View key={dayName} style={styles.dayLabelColumn}>
                    <Text style={styles.dayLabelText}>{dayName}</Text>
                </View>
            ))}
        </View>
    );

    const renderDateGrid = () => {
        const dayCells = [];

        // 1. Add empty cells for days before the first day of the current month
        for (let i = 0; i < firstDayOfMonthOffset; i++) {
            dayCells.push(<View key={`empty-start-${i}`} style={styles.dayColumn} />);
        }

        // 2. Add cells for each day of the current month
        for (let day = 1; day <= daysInCurrentMonth; day++) {
            const isToday = (day === currentDate); // Simplified: Calendar always shows current month/year

            dayCells.push(
                <View key={day} style={styles.dayColumn}>
                    <TouchableOpacity
                        style={[
                            styles.dayButton,
                            isToday ? styles.todayButtonHighlight : {}
                        ]}
                        onPress={() => console.log(`Date pressed: ${monthNames[currentMonth]} ${day}, ${currentYear}`)}
                    >
                        <Text style={[styles.dayButtonText, isToday ? styles.todayButtonTextHighlight : {}]}>
                            {day}
                        </Text>
                    </TouchableOpacity>
                </View>
            );
        }

        // 3. Add empty cells to fill the last row if needed, for consistent grid appearance
        const totalCellsInGrid = firstDayOfMonthOffset + daysInCurrentMonth;
        const remainingCellsToFillLastRow = (7 - (totalCellsInGrid % 7)) % 7;
        for (let i = 0; i < remainingCellsToFillLastRow; i++) {
            dayCells.push(<View key={`empty-end-${i}`} style={styles.dayColumn} />);
        }

        return <View style={styles.dateGridContainer}>{dayCells}</View>;
    };

    // --- Main Component Return ---
    return (
        <SafeAreaView style={styles.safeAreaContainer}>
            <View style={styles.calendarCard}>
                {renderCalendarHeader()}
                {renderDayLabels()}
                {renderDateGrid()}
            </View>
        </SafeAreaView>
    );
};

// --- Styles ---
const styles = StyleSheet.create({
    safeAreaContainer: {
        flex: 1,
        backgroundColor: '#EFEFF4', // Light gray background, common in iOS
        justifyContent: 'center', // Center the calendar card if it doesn't fill the screen
        alignItems: 'center',
    },
    calendarCard: {
        width: screenWidth - (2 * CALENDAR_CARD_MARGIN), // Card width based on screen width and margins
        padding: CALENDAR_CARD_PADDING,
        backgroundColor: '#FFFFFF', // White background for the calendar card
        borderRadius: 12,          // Rounded corners
        shadowColor: "#000",       // Shadow for depth
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3.84,
        elevation: 5,              // Elevation for Android shadow
    },
    calendarHeader: {
        marginVertical: 18,
        alignItems: 'center',
    },
    calendarHeaderText: {
        fontSize: 22,
        fontWeight: '600',         // Semibold for a modern look
        color: '#1C1C1E',          // Dark text color
    },
    dayLabelsContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    dayLabelColumn: {              // Each label takes up a column's width
        width: columnCellWidth,
        alignItems: 'center',
        paddingVertical: 8,
    },
    dayLabelText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#8E8E93',          // Muted gray for day labels (iOS-like)
    },
    dateGridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',          // Allow days to wrap to the next line
    },
    dayColumn: {                   // Container for each day cell, defines the grid structure
        width: columnCellWidth,
        height: columnCellWidth,   // Make the column area roughly square for good spacing
        alignItems: 'center',      // Center the day button within the column
        justifyContent: 'center',
    },
    dayButton: {                   // The interactive (touchable) part of the day cell
        width: dayButtonSize,
        height: dayButtonSize,
        borderRadius: dayButtonSize / 2, // Make it circular
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F2F2F7', // Light gray for non-selected days
    },
    todayButtonHighlight: {
        backgroundColor: '#007AFF', // Standard iOS blue for highlighting "today"
    },
    dayButtonText: {
        fontSize: 16,
        color: '#1C1C1E',
    },
    todayButtonTextHighlight: {
        color: '#FFFFFF',          // White text for the highlighted "today" button
        fontWeight: '700',         // Bold text for "today"
    }
});

export default CalendarScreen;