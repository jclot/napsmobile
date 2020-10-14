import * as React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { Image, StyleSheet } from 'react-native'

import HomeScreen from '../screens/HomeScreen.js';

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

const Stack = createStackNavigator();

function HomeStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{

        headerTintColor: 'salmon',
        headerTitle: 'Home',
        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        headerBackTitleVisible: false,
      
      }}
      />
    </Stack.Navigator>
  );
}


const styles = StyleSheet.create({

  Logo: {

    

  }
  

})

export default HomeStackScreen;