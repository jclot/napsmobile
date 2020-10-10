import React from 'react';
import {Text, View, TouchableOpacity, StyleSheet} from 'react-native';
import firebase from 'firebase'

function UserProfile({ navigation }) {

    return (

        <TouchableOpacity style={styles.card}
   onPress={() => {firebase.auth().signOut(); navigation.navigate('InstructionsScreen');}}>
  <Text style={styles.card_content}>Log out</Text>
  </TouchableOpacity>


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
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      borderRadius: 5,
      paddingTop: 10
    
    },
    card_content: {
    
      fontSize: 14,
      marginHorizontal: 15,
      marginVertical: 10,
      fontWeight: '400'
      
    },

});



export default UserProfile;