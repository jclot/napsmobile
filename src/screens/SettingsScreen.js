import  React, { useState } from 'react';
import { Text, View, Switch, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
// import Anchor from '../screen-screen/Anchor.js';
import firebase from 'firebase';

function SettingScreen({ navigation }) {

  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (

  <ScrollView style={styles.card_back} scrollEnabled={false}>

{/* <View>
    <TextInput
    style={styles.text_input}
    placeholder= 'Search'
    placeholderTextColor= 'black' />

  </View> */}

  {/* <View style={styles.separator}></View>
  <View style={styles.separator}></View>
  <View style={styles.separator}></View>
  <View style={styles.separator}></View> */}
{/* About Naps */}

  <Text style={styles.card_title}>About Naps</Text>
    <View style={{ alignSelf: 'center'}}>
      <View style={styles.hr}></View>
        </View>

              <View style={styles.separator}></View>
              <View style={styles.separator}></View>

  <TouchableOpacity style={styles.card}
    onPress={() => navigation.navigate('Privacy Policy')}>
            <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-checkmark-circle" size={22} color="salmon" />
            </View>
        <Text style={styles.card_content}>Privacy Policy</Text>
            <View style={{paddingLeft: 235}}>
                <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
            </View>
  </TouchableOpacity>


              <View style={styles.separator}></View>
              <View style={styles.separator}></View>


  <TouchableOpacity style={styles.card}
    onPress={() => navigation.navigate('Terms & Conditions')}>
        <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-briefcase" size={22} color="salmon" />
        </View>
    <Text style={styles.card_content}>Terms & Conditions</Text>
        <View style={{paddingLeft: 198}}>
          <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
        </View>
  </TouchableOpacity>


            <View style={styles.separator}></View>
            <View style={styles.separator}></View>


  <TouchableOpacity style={styles.card}
      onPress={() => navigation.navigate('Sources')}>
        <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-link" size={22} color="salmon" />
        </View>
    <Text style={styles.card_content}>Sources</Text>
        <View style={{paddingLeft: 272}}>
          <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
        </View>
  </TouchableOpacity>


  <View style={styles.separator}></View>


{/* About Me */}


  <Text style={styles.card_title}>About Me</Text>
    <View style={{ alignSelf: 'center'}}>
      <View style={styles.hr}></View>
  </View>

  <View style={styles.separator}></View>
  <View style={styles.separator}></View>


  <TouchableOpacity style={styles.card}
      onPress={() => navigation.navigate('Contact Me')}>
        <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-mail" size={22} color="salmon" />
        </View>
    <Text style={styles.card_content}>Contact Me </Text>
        <View style={{paddingLeft: 245}}>
          <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
        </View>
  </TouchableOpacity>


  <View style={styles.separator}></View>
  <View style={styles.separator}></View>


  <TouchableOpacity style={styles.card}
    onPress={() => navigation.navigate('About Me')}>
        <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-information-circle" size={22} color="salmon" />
        </View>
    <Text style={styles.card_content}>About Me</Text>
      <View style={{paddingLeft: 260}}>
        <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
      </View>
  </TouchableOpacity>


{/* App Settings */}


  {/* <View style={styles.separator}></View> */}


  {/* <Text style={styles.card_title}>App Settings</Text>
    <View style={{ alignSelf: 'center'}}>
    <View style={styles.hr}></View>
  </View>

  <View style={styles.separator}></View>
  <View style={styles.separator}></View>

  <View style={styles.card}>
    <Text style={styles.card_content_app}>Dark/Light mode</Text>
  <View style={{paddingLeft: 155}}>

    <Switch
        trackColor={{ false: "#767577", true: "salmon" }}
        thumbColor={isEnabled ? "white" : "#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={isEnabled}
        style={styles.switch}
      />

      </View>
      </View> */}


    <View style={styles.separator}></View>



{/* Profile  */}


<Text style={styles.card_title}>Profile</Text>
  <View style={{ alignSelf: 'center'}}>
  <View style={styles.hr}></View>
  </View>


  {/* <TouchableOpacity style={styles.card}
  onPress={() => navigation.navigate('MyClothes')}>


  <Text style={styles.card_content}>My Clothes </Text>
  <View style={{paddingLeft: 260}}>
    <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
    </View>


  </TouchableOpacity> */}

    <View style={styles.separator}></View>
    <View style={styles.separator}></View>

    {/* My Account */}

    <TouchableOpacity style={styles.card}
        onPress={() => navigation.navigate('UserProfile')}>
         <View style={{paddingLeft: 10}}>
                 <Ionicons name="ios-person" size={22} color="salmon" />
        </View>
    <Text style={styles.card_content}>My Account</Text>
          <View style={{paddingLeft: 245}}>
            <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
          </View>
    </TouchableOpacity>


  {/* <View>
    <Image
    style={styles.setting_illustration}
    source={require('../assets/unDraw/undraw_Online_shopping_re_k1sv.png')}
    />

  </View> */}


  </ScrollView>
  );
}

// Styles Settings

const styles = StyleSheet.create({

card_back: {

  paddingTop: 120,
},

card: {
  backgroundColor: '#fff',
  shadowOffset: { width: 1, height: 1 },
  shadowColor: '#333',
  shadowOpacity: 0.3,
  shadowRadius: 1,
  marginHorizontal: 4,
  marginVertical: 6,
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  borderRadius: 5

},
card_content: {

  fontSize: 14,
  marginHorizontal: 15,
  marginVertical: 10,
  fontWeight: '400'

},
card_content_app: {

  fontSize: 14,
  marginHorizontal: 15,
  marginVertical: 10,
  fontWeight: '400',
},
card_title: {

  textAlign: 'center',
  color: 'black',
  fontSize: 15,
  fontWeight: 'bold',


},
separator: {

  paddingTop: 10

},
switch: {

  marginLeft: 50,

},
hr: {

  borderBottomColor: 'black',
  borderBottomWidth: 2,
  borderRadius: 10,
  paddingTop: 10,
  width: 130,

},
arrow_forward: {

  textAlign: 'right'

},

// setting_illustration: {

//   width: 225,
//   height: 225,
//   alignSelf: 'center',
//   marginTop: 40,
//   borderRadius: 10

// }

// Copyright: {

//         color: '#CECECE',
//         fontSize: 13,
//         textAlign: 'center',
//         marginTop: 60,

// },

text_input: {

  borderColor: 'black',
  borderWidth: 2,
  height: 40,
  marginTop: 10,
  marginLeft: 20,
  marginRight: 20,
  fontSize: 16,
  borderRadius: 10,
  textAlign: 'center',
  color: 'black',

},


});

export default SettingScreen;
