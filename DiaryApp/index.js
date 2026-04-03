/**
 * Main application entry point.
 * IMPORTANT: react-native-gesture-handler import must be the first line.
 */
import 'react-native-gesture-handler'; // <<< MUST BE FIRST
import {AppRegistry} from 'react-native';
import App from './App'; // Imports the main App component from App.tsx
import {name as appName} from './app.json';

// Registers the main application component
AppRegistry.registerComponent(appName, () => App);
