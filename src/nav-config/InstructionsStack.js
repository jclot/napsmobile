import * as React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import InstructionsScreen from '../screens/InstructionsScreen.js';
import LoginScreen from '../Auth/LoginScreen.js'
import RegisterScreen from '../Auth/RegisterScreen.js';

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

const Stack = createStackNavigator();

function InstructionsStackScreen() {
   return(
    <Stack.Navigator>
      <Stack.Screen 
      name="InstructionsScreen" 
      component={InstructionsScreen} 
      options={{

        headerTintColor: 'white',
        headerTitle: 'Instructions',
        headerShown: false,
        cardStyleInterpolator: forFade,
      
      }}
      />
      <Stack.Screen 
      name="Login" 
      component={LoginScreen} 
      options={{

        headerTintColor: 'white',
        headerTitle: 'Login',
        headerTransparent: true,
        cardStyleInterpolator: forFade
      
      }}
      />
      <Stack.Screen 
      name="Register" 
      component={RegisterScreen} 
      options={{

        headerTintColor: 'white',
        headerTitle: 'Register',
        headerTransparent: true,
        cardStyleInterpolator: forFade,
      
      }}
      />
      
    </Stack.Navigator>
  );
}



export default InstructionsStackScreen;