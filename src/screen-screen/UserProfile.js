import React, {useState, useEffect} from 'react';
import {Text, View, TouchableOpacity, StyleSheet, ScrollView, Image, Platform, Alert} from 'react-native';
import firebase from 'firebase'
import Avatar from 'react-native-interactive-avatar'
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import AsyncStorage from '@react-native-community/async-storage';

import * as ImagePicker from 'expo-image-picker';

function UserProfile({ navigation }) {

  // const [value, setValue] = useState('')

  const user = firebase.auth().currentUser;
  let profilePic;

  const deleteUser = () => {

      Alert.alert(
          'Are you sure you want to delete your account?',
          '',
          [
              {
                  text: 'No'
              },
              {
                  text: 'Yes',
                  onPress: () => {user.delete(); navigation.navigate('InstructionsScreen')}
              }
          ]
      );

    //user.delete().then(function() {

      //console.log('Succefully deleted')

    //}).catch(function(error) {

      // Alert.alert(error.message);

    //})

  }
  const logOut = () => {

      Alert.alert(
          'Are you sure you want to log out your account?',
          '',
          [
              {
                  text: "No"
              },
              {
                  text: "Yes",
                  onPress: () => {firebase.auth().signOut(); navigation.navigate('InstructionsScreen')}
              }
          ]
      )

  }

  const [selectedImage, setSelectedImage] =  useState(null);


  const openImagePickerAsync = async () => {
    const permissionResult = await ImagePicker.requestCameraRollPermissionsAsync();

    if (permissionResult.granted === false) {
      alert('Permission to access camera roll is required!');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      videoExportPreset: false
    });
    // const takePhoto = await ImagePicker.launchCameraAsync({
    //   allowsEditing: true,
    //   mediaTypes: ImagePicker.MediaTypeOptions.All,
    // })
    if (pickerResult.cancelled === true) {
      return;
    }

    setSelectedImage({ photoURL: pickerResult.uri });
    AsyncStorage.setItem("profilePic", JSON.stringify(selectedImage.photoURL))

  };

  const saveImageData = async () => {

   const profilePic = await AsyncStorage.getItem("profilePic")


  }

  // const photoURl = async () => {

  //   await user.updateProfile({

  //     photoURL: selectedImage.localUri

  //   }).then(function() {

  //     alert('Change photo successfully!');


  //   }).catch(function(err){

  //     alert(err);

  //   })

  // }



    return (

    <ScrollView style={{flex: 1, marginTop: 80}} scrollEnabled={false}>


        <View style={{alignSelf: 'center'}}>
         {selectedImage == null
         ? ( <TouchableOpacity onPress={openImagePickerAsync}><Image  source={require('../assets/ImageProfile.jpg')} style={{width: 100, height: 100, borderRadius: 400/ 2, alignSelf: 'center', marginBottom: 10, marginTop: 30}} /></TouchableOpacity>)
         : (<TouchableOpacity onPress={openImagePickerAsync}><Image source={{ uri: selectedImage.photoURL }} style={{width: 100, height: 100, borderRadius: 400/ 2, alignSelf: 'center', marginBottom: 10, marginTop: 30}} /></TouchableOpacity>)}
        </View>

        {/* <TouchableOpacity onPress={openImagePickerAsync} style={{alignSelf: 'center'}}>
        <Text style={styles.icons_func}>Change</Text>
        </TouchableOpacity> */}


        <View style={styles.separator}></View>
        <View style={styles.separator}></View>

        <View style={styles.card_back}>
        <View style={{marginBottom: 20}}>

        {/* display the user name */}

        <View style={[styles.card, styles.card_content_user_name]}>
          <View style={{marginLeft: 20}}>
            <Ionicons name="ios-contact" size={30} color="salmon" />
          </View>
            <Text style={[styles.card_content, styles.card_content_user_name]}>{user.displayName}</Text>
        </View>

        {/* display the user email */}

        <View style={[styles.card, styles.card_content_user_name]}>
          <View style={{marginLeft: 20}}>
            <Ionicons name="ios-at" size={30} color="salmon" />
          </View>
            <Text style={[styles.card_content, styles.card_content_user_name]}>{user.email}</Text>
          </View>
        </View>

        {/* redirect to change the password */}

        <TouchableOpacity style={styles.card}
            onPress={() => navigation.navigate('ChangePassword')}>
              <Text style={styles.card_content}>Change Password</Text>
                <View style={{paddingLeft: 235}}>
                  <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
                </View>
        </TouchableOpacity>

        {/* redirect to change the user name */}

        <TouchableOpacity style={styles.card}
            onPress={() => navigation.navigate('ChangeName')}>
              <Text style={styles.card_content}>Change Name</Text>
                <View style={{paddingLeft: 260}}>
                  <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
                </View>
        </TouchableOpacity>

        {/* redirect to change the mail */}

        <TouchableOpacity style={styles.card}
            onPress={() => navigation.navigate('ChangeMail')}>
              <Text style={styles.card_content}>Change Mail</Text>
                <View style={{paddingLeft: 271}}>
                  <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
                </View>
        </TouchableOpacity>

        </View>

      <View style={styles.special_cards}>
      <View style={styles.card_back}>

        {/* Log Out the user of the session */}

        <TouchableOpacity style={styles.card}
            onPress={() => logOut()}>
              <Text style={styles.card_content}>Log out</Text>
                <View style={{paddingLeft: 300}}>
                  <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
                </View>
        </TouchableOpacity>

        {/* Delete totally the user */}

        <TouchableOpacity style={styles.card}
            onPress={() => deleteUser()}>
              <Text style={styles.card_content}>Delete User</Text>
                <View style={{paddingLeft: 273}}>
                  <Ionicons name="ios-arrow-forward" size={24} color="salmon" />
                </View>
        </TouchableOpacity>

      </View>
      </View>

    </ScrollView>

    );

}


const styles = StyleSheet.create({


  card_back: {

    paddingTop: 20,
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
    borderRadius: 5,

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
    fontSize: 17,
    fontWeight: 'bold'

  },

  separator: {

    paddingTop: 5

  },

  switch: {

    marginLeft: 50,



  },

  hr: {

    borderBottomColor: 'black',
    borderBottomWidth: 2,
    borderRadius: 10,
    paddingTop: 10,
    width: 150,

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

  Copyright: {

     color: '#CECECE',
     fontSize: 14,
     textAlign: 'center',
     marginTop: 90,

  },

  icons_func: {

    color: 'black',
    fontWeight: '500',
    fontSize: 15

  },

  special_cards: {

    marginTop: 135

  },

  card_content_user_name: {

    fontWeight: '500',
    fontSize: 18,
    textAlign: 'center',
    alignSelf: 'center'


  }

});



export default UserProfile;
