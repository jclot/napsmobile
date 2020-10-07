import * as React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

import SettingsScreen from '../screens/SettingsScreen.js';
import Terms from '../screen-screen/TermsContent.js';
import PrivacyPolicy from '../screen-screen/PrivacyPolicy.js';
import ContactMe from '../screen-screen/ContactMe.js';


const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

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
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid 
        
      
      }}
      />
      <Stack.Screen 
      name="Terms & Conditions" 
      component={Terms} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Terms & Conditions',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid
      
      }}
      />
      <Stack.Screen 
      name="Privacy Policy" 
      component={PrivacyPolicy} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Privacy Policy',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid
      
      
      }}
      />
      <Stack.Screen 
      name="Contact Me" 
      component={ContactMe} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Contact Me',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid 
      
      
      }}
      />
    </Stack.Navigator>
  );
}

export default SettingsStackScreen;