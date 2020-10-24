import { StatusBar } from 'expo-status-bar';
import React, {useEffect} from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Route from './src/nav-config/Route.js';

export default function App({ navigation }) {
  
  
  return (
  <>
      {/* <Weather /> */}
      <Route />
  </>

  );
}

