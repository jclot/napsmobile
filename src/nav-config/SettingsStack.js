import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SettingsScreen from '../screens/SettingsScreen.js';
import Terms from '../screen-screen/TermsContent.js';
import PrivacyPolicy from '../screen-screen/PrivacyPolicy.js';
import ContactMe from '../screen-screen/ContactMe.js';


const Stack = createStackNavigator();

function SettingsStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Settings" 
      component={SettingsScreen} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Settings',
      
      }}
      />
      <Stack.Screen 
      name="Terms & Conditions" 
      component={Terms} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Terms & Conditions',
      
      }}
      />
      <Stack.Screen 
      name="Privacy Policy" 
      component={PrivacyPolicy} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Privacy Policy',
      
      }}
      />
      <Stack.Screen 
      name="Contact Me" 
      component={ContactMe} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Contact Me',
      
      }}
      />
    </Stack.Navigator>
  );
}

export default SettingsStackScreen;