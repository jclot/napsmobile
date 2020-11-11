import * as React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native'
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import AntDesign from '../../node_modules/@expo/vector-icons/AntDesign.js';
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

        fontSize: 24

        },
        headerRight: ()  => (

          <TouchableOpacity>
          <View style={styles.search_icon}>
          <AntDesign name="search1" size={24} color="salmon" />
          </View>
          </TouchableOpacity>
        ),

        headerLeft: () => (

          <TouchableOpacity onPress={() => navigation.navigate('Settings', { screen: 'UserProfile' })}>
          <View style={styles.profile_icon}>
          <AntDesign name="infocirlceo" size={24} color="salmon" />
          </View>
          </TouchableOpacity>

        )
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
        headerShown: false,
        headerTransparent: true,
        
      }}
      />


    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({

  search_icon: {

    marginRight: 20

  },

  profile_icon: {

    marginLeft: 20

  }


})

export default LibraryStackScreen;