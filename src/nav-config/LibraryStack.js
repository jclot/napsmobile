import * as React from 'react';

import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';

import LibraryScreen from '../screens/LibraryScreen';
import EditPhoto from '../screen-screen/EditPhoto.js'


const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

const Stack = createStackNavigator();

function LibraryStackScreen() {
  return (
    <Stack.Navigator>
    
      <Stack.Screen 
      name="Library" 
      component={LibraryScreen} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Library',
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
        headerShown: true,
        headerTransparent: true,
        headerTitleStyle: {

        fontSize: 20

        },
      }}
      />


      <Stack.Screen 
      name="Edit" 
      component={EditPhoto} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Edit',
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
        headerShown: true,
        headerTransparent: true
      }}
      />


    </Stack.Navigator>
  );
}

export default LibraryStackScreen;