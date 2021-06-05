import * as React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { TouchableOpacity, StyleSheet, View } from 'react-native'
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import AntDesign from '../../node_modules/@expo/vector-icons/AntDesign.js';


import SettingsScreen from '../screens/SettingsScreen.js';
import Terms from '../screen-screen/TermsContent.js';
import PrivacyPolicy from '../screen-screen/PrivacyPolicy.js';
import ContactMe from '../screen-screen/ContactMe.js';
import MyClothes from '../screen-screen/Clothes.js';
import AboutMe from '../screen-screen/AboutMe.js'
import Sources from '../screen-screen/Sources.js';
import UserProfile from '../screen-screen/UserProfile.js';

import ChangePassword from '../screen-screen/ChangePass.js';
import ChangeName from '../screen-screen/ChangeName.js';
import ChangeMail from '../screen-screen/ChangeMail.js';
import LoginScreenVerify from '../Auth/LoginScreenVerify.js';

const forFade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
});

const Stack = createStackNavigator();

function SettingsStackScreen() {
  return (
    <Stack.Navigator>


      <Stack.Screen
      name="Settings"
      component={SettingsScreen}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Settings',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerShown: true,
        headerTransparent: true,
        headerTitleStyle: {

        fontSize: 24
        },
        headerRight: () => (

          <TouchableOpacity>
          <View style={styles.search_icon}>
          <AntDesign name="search1" size={24} color="salmon" />
          </View>
          </TouchableOpacity>

        )



      }}
      />
      <Stack.Screen
      name="Terms & Conditions"
      component={Terms}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Terms & Conditions',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,

      }}
      />
      <Stack.Screen
      name="Privacy Policy"
      component={PrivacyPolicy}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Privacy Policy',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,


      }}
      />
      <Stack.Screen
      name="Contact Me"
      component={ContactMe}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Contact Me',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerTransparent: true,


      }}
      />
      <Stack.Screen
      name="MyClothes"
      component={MyClothes}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'My Clothes',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,



      }}
      />

      <Stack.Screen
      name="About Me"
      component={AboutMe}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'About Me',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerTransparent: true

      }}
      />

      <Stack.Screen
      name="Sources"
      component={Sources}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Sources',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,


      }}
      />
      <Stack.Screen
        name="LoginScreenVerify"
        component={LoginScreenVerify}
      options={{
            headerTintColor: 'salmon',
            headerTitle: 'Re-Authenticate',
            headerBackTitleVisible: false,
            headerTransparent: true

      }}
      />
      <Stack.Screen
      name="UserProfile"
      component={UserProfile}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'My account',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerTransparent: true,

      }}
      />

      <Stack.Screen
      name="ChangePassword"
      component={ChangePassword}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Change Password',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerTransparent: true,


      }}
      />
      <Stack.Screen
      name="ChangeName"
      component={ChangeName}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Change Name',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
        headerTransparent: true,


      }}
      />
      <Stack.Screen
      name="ChangeMail"
       component={ChangeMail}
      options={{
        headerTintColor: 'salmon',
        headerTitle: 'Change E-mail',
        cardStyleInterpolator: CardStyleInterpolators.forScaleFromCenterAndroid,
        headerBackTitleVisible: false,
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

})

export default SettingsStackScreen;
