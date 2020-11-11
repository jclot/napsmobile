import React from 'react';
import { StatusBar } from 'react-native';

import { NavigationContainer, DefaultTheme, DarkTheme  } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { AppearanceProvider, useColorScheme } from 'react-native-appearance';

import CameraScreen from '../screens/CameraScreen.js';
import HomeStackScreen from './HomeStack.js';
import LibraryStackScreen from './LibraryStack.js';
import SettingsStackScreen from './SettingsStack.js';
import OutfitStackScreen from './OutfitStack.js';
import InstructionsStackScreen from './InstructionsStack.js'

import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import AntDesign from '../../node_modules/@expo/vector-icons/AntDesign.js';



const Tab = createBottomTabNavigator();


function Route() {
  
  // const scheme = useColorScheme();

  // const MyDarkTheme = {

  //   dark: true,
  //   colors: {

  //     primary: "#9933FF",
  //     background: "#000023",
  //     card: "#000028",
  //     text: "#ffffff",
  //     border: "#000028"

  //   }

  // }

  return (

  <AppearanceProvider>
  {/* theme={scheme === "dark" ? MyDarkTheme : DefaultTheme} */}
    <NavigationContainer >
    
      <Tab.Navigator
        
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Home') {
              iconName = focused
                ? 'home'
                : 'home';
            } else if (route.name === 'Settings') {
              iconName = focused 
                ? 'setting' 
                : 'setting';
            } else if (route.name === 'Camera') {
              iconName = focused 
                ? 'camerao' 
                : 'camerao';
            } else if (route.name === 'Library') {
              iconName = focused 
                ? 'picture' 
                : 'picture';
            } else if (route.name === 'Outfit Day') {
              iconName = focused
              ? 'ios-today'
              : 'ios-today';
              
            } 
      
            // You can return any component that you like here!
            return <AntDesign name={iconName} size={28} color={color} />;
          },
        })}

        tabBarOptions={{
          activeTintColor: 'salmon',
          inactiveTintColor: 'gray',
          showLabel: false,
          labelStyle: {

            fontSize: 12,
            fontFamily: 'Arial',

          },
          style: {

          backgroundColor:'transparent',
          borderTopWidth: 0,
          position: 'absolute',
          elevation: 0,
          marginBottom: 7,

          }
          
          
        }}
      >
    
        <Tab.Screen name="InstructionsScreen" component={InstructionsStackScreen} options={({ route }) => ({tabBarButton: () => null, tabBarVisible: false }) }/>
        
        <Tab.Screen name="Home" component={HomeStackScreen} />

        <Tab.Screen name="Camera" component={CameraScreen} />

        <Tab.Screen name="Library" component={LibraryStackScreen} options={({ route }) => ({tabBarButton: () => null, tabBarVisible: false }) }/>

        {/* <Tab.Screen name="Outfit Day" component={OutfitStackScreen} /> */}

        <Tab.Screen name="Settings" component={SettingsStackScreen} />


      </Tab.Navigator>
       <StatusBar barStyle="dark-content" backgroundColor="#ecf0f1" />
    </NavigationContainer>
    </AppearanceProvider>
  
    
  
  
  );
}

export default Route;
