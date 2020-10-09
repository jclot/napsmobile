import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Route from './src/nav-config/Route.js';
import Weather from './src/weather/Weather'



export default function App() {
  return (
    <>
    {/* <Weather /> */}
   <Route />
   </>

  );
}

