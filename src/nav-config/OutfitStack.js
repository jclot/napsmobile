import * as React from 'react';

import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

import OutfitScreen from '../screens/OutfitScreen.js';
import OutfitForm from '../screen-screen/OutfitForm.js';
import ImageImporting from '../screen-screen/ImageImportingLibraryForm.js';

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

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
        cardStyleInterpolator:  CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
        headerShown: true,
        headerTransparent: true
      
      }}
      />


      <Stack.Screen 
      name="Outfit Form" 
      component={OutfitForm} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: '',
        headerLeft: null,
        headerShown: false,
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
        
      
      }}
      />


      <Stack.Screen 
      name="Image Importing" 
      component={ImageImporting} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: '',
        headerLeft: null,
        headerShown: false,
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
      
      }}
      />

      
    </Stack.Navigator>
  );
}

export default OutfitStackScreen;