import * as React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { TouchableOpacity, StyleSheet, View } from 'react-native'
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import AntDesign from '../../node_modules/@expo/vector-icons/AntDesign.js';

import HomeScreen from '../screens/HomeScreen.js';

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

const Stack = createStackNavigator();

function HomeStackScreen({ navigation }) {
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

          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <View style={styles.profile_icon}>
            <AntDesign name="setting" size={24} color="salmon" />
          </View>
          </TouchableOpacity>

        )
      }}
      />

    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({

    search_icon: {

      marginRight: 20,


    },

    profile_icon: {

      marginLeft: 20,

    }


})



export default HomeStackScreen;
