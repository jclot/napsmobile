import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen.js';
import IconLogo from '../component/Icon.js';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';

const Stack = createStackNavigator();

function HomeStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{
        headerStyle: {
          backgroundColor: 'tomato',
        },
        headerTintColor: 'black',
        headerTitle: 'Home',
      
      }}
      />
    </Stack.Navigator>
  );
}

export default HomeStackScreen;