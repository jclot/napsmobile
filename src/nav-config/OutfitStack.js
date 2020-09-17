import * as React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import OutfitScreen from '../screens/OutfitScreen.js';
import OutfitForm from '../screen-screen/OutfitForm.js';



const Stack = createStackNavigator();

function OutfitStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Outfit Day" 
      component={OutfitScreen} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Outfit Day',
      
      }}
      />
      <Stack.Screen 
      name="Outfit Form" 
      component={OutfitForm} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Outfit Form',
      
      }}
      />
    </Stack.Navigator>
  );
}

export default OutfitStackScreen;