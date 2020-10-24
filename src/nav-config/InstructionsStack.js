import * as React from 'react';

import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

import InstructionsScreen from '../screens/InstructionsScreen.js';
import LoginScreen from '../Auth/LoginScreen.js'
import RegisterScreen from '../Auth/RegisterScreen.js';
import ForgotPasswordScreen from '../screen-screen/ForgotPass.js';


import IntroSlider from '../screen-screen/IntroSlider.js'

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
        headerTitle: 'Welcome',
        headerShown: false,
        cardStyleInterpolator: forFade,
        headerBackTitleVisible: false,
      
      }}
      />


      <Stack.Screen 
      name="Login" 
      component={LoginScreen} 
      options={{

        headerTintColor: 'white',
        headerTitle: 'Log In',
        headerTransparent: true,
        cardStyleInterpolator: forFade,
        headerBackTitleVisible: false,
      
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
        headerBackTitleVisible: false,
      
      }}
      />


      <Stack.Screen 
      name="Intro" 
      component={IntroSlider} 
      options={{

        headerTintColor: 'salmon',
        headerTitle: '',
        headerBackTitleVisible: false,
        headerTransparent: true,
        gestureEnabled: false,
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid
        
      }}
      />

      
      <Stack.Screen 
      name="ForgotPassword" 
      component={ForgotPasswordScreen} 
      options={{

        headerTintColor: 'white',
        headerTitle: 'Forgot Password',
        headerTransparent: true,
        cardStyleInterpolator: forFade,
        headerBackTitleVisible: false,
        
      }}
      />
      
    </Stack.Navigator>
  );
}



export default InstructionsStackScreen;