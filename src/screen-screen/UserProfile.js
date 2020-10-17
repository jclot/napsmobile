import React, {useState, useEffect} from 'react';
import {Text, View, TouchableOpacity, StyleSheet, ScrollView, Image, Platform} from 'react-native';
import firebase from 'firebase'
import Avatar from 'react-native-interactive-avatar'

import * as ImagePicker from 'expo-image-picker';



function UserProfile({ navigation }) {



  // const [value, setValue] = useState('')

  const user = firebase.auth().currentUser;

  const deleteUser = () => {

    user.delete().then(function() {

      console.log('Succefully deleted')

    }).catch(function(error) {

       Alert.alert(error.message);

    })

  }

  let [selectedImage, setSelectedImage] =  useState(null);

  let openImagePickerAsync = async () => {
    let permissionResult = await ImagePicker.requestCameraRollPermissionsAsync();

    if (permissionResult.granted === false) {
      alert('Permission to access camera roll is required!');
      return;
    }

    let pickerResult = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      videoExportPreset: ImagePicker.VideoExportPreset.MediumQuality
    });
    if (pickerResult.cancelled === true) {
      return;
    }

    setSelectedImage({ localUri: pickerResult.uri });
  };


  

    return (

    <ScrollView style={{flex: 1}} scrollEnabled={false}>

    
        <View>
         {selectedImage == null ? (<Image  source={require('../assets/ImageProfile.jpg')} style={{width: 100, height: 100, borderRadius: 400/ 2, alignSelf: 'center', marginBottom: 10, marginTop: 30}} />) : (<Image  source={{ uri: selectedImage.localUri }} style={{width: 100, height: 100, borderRadius: 400/ 2, alignSelf: 'center', marginBottom: 10, marginTop: 30}} />)}
        </View>

        <TouchableOpacity onPress={openImagePickerAsync} style={{alignSelf: 'center'}}>
        <Text style={styles.icons_func}>Change</Text>
        </TouchableOpacity>


        <View style={styles.separator}></View>
        <View style={styles.separator}></View>

        <View style={styles.card_back}>
        <TouchableOpacity>
        <View style={styles.card}>
        <Text style={styles.card_content}>Name: {user.displayName} </Text>
        </View>
        </TouchableOpacity>
        <TouchableOpacity>
        <View style={styles.card}>
        <Text style={styles.card_content}>Email: {user.email} </Text>
        </View>
        </TouchableOpacity>
      </View>


  
      <View style={styles.card_back}>
        <TouchableOpacity style={styles.card}
        onPress={() => {firebase.auth().signOut(); navigation.navigate('InstructionsScreen');}}>
        <Text style={styles.card_content}>Log out</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card}
        onPress={() => {deleteUser(); navigation.navigate('InstructionsScreen');}}>
        <Text style={styles.card_content}>Delete User</Text>
        </TouchableOpacity>
      </View>
      
        


    </ScrollView>     

    );

}


const styles = StyleSheet.create({


    card_back: {

      marginTop: 10,
      marginBottom: 300


    },

      
    card: {
      backgroundColor: '#fff',
      shadowOffset: { width: 1, height: 1 },
      shadowColor: '#333',
      shadowOpacity: 0.3,
      shadowRadius: 1,
      borderRadius: 5,
      margin: 10
      
   
    
    },
    card_content: {
    
      fontSize: 15,
      marginHorizontal: 15,
      marginVertical: 10,
      fontWeight: '400',
      textAlign: 'left'

      
    },

    text_input: {

      borderColor: 'salmon',
      borderWidth: 2,
      height: 40,
      margin: 20,
      fontSize: 16,
      borderRadius: 10,
      textAlign: 'center',
      color: 'gray',
      
  },

  card_title: {

    textAlign: 'center',
    color: 'black',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 20
  
  },
  separator: {
  
    paddingTop: 5
  
  },

  hr: {

    borderBottomColor: 'black',
    borderBottomWidth: 2.5,
    borderRadius: 2 * 5,
    paddingTop: 10,
    width: 200,
  
  },

  icons_func: {

    color: 'black',
    fontWeight: '500',
    fontSize: 15

  }

});



export default UserProfile;