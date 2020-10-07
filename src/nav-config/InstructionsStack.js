import * as React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';


import InstructionsScreen from '../screens/InstructionsScreen.js';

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

        headerTintColor: 'salmon',
        headerTitle: 'Instructions',
        headerShown: false,
        cardStyleInterpolator: forFade,
      
      }}
      />
    </Stack.Navigator>
  );
}



export default InstructionsStackScreen;