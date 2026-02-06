import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Profile from './components/profile';
import MyTodos from './components/myTodos';
import { styles } from './styles/global';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.mainContainer}>
        <Profile/>
        <MyTodos/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
