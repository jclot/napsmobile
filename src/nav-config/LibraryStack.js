import * as React from 'react';

import { createStackNavigator } from '@react-navigation/stack';

import LibraryScreen from '../screens/LibraryScreen';
import EditPhoto from '../screen-screen/EditPhoto.js'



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
      
      }}
      />
      <Stack.Screen 
      name="Edit" 
      component={EditPhoto} 
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Edit',

      
      }}
      />
    </Stack.Navigator>
  );
}

export default LibraryStackScreen;