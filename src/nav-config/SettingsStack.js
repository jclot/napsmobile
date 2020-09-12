import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SettingsScreen from '../screens/SettingsScreen.js';


const Stack = createStackNavigator();

function SettingsStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Settings" 
      component={SettingsScreen} 
      options={{
        headerStyle: {
          backgroundColor: 'tomato',
        },
        headerTintColor: 'black',
        headerTitle: 'Settings',
      
      }}
      />
    </Stack.Navigator>
  );
}

export default SettingsStackScreen;