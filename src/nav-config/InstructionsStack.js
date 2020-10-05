import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';


import InstructionsScreen from '../screens/InstructionsScreen.js';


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
        headerShown: false
      
      }}
      />
    </Stack.Navigator>
  );
}



export default InstructionsStackScreen;