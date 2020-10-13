import React, {useState} from 'react';
import {Text, View, TouchableOpacity, StyleSheet, ScrollView, TextInput} from 'react-native';
import firebase from 'firebase'

function UserProfile({ navigation }) {

  const [value, setValue] = useState('')

  const user = firebase.auth().currentUser;

  const deleteUser = () => {

    user.delete().then(function() {

      console.log('Succefully deleted')

    }).catch(function(error) {

       Alert.alert(error.message);

    })


  }

    return (

    <ScrollView style={{flex: 1}}>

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
      
   
    
    },
    card_content: {
    
      fontSize: 15,
      marginHorizontal: 15,
      marginVertical: 10,
      fontWeight: '500',
      textAlign: 'center'

      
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

});



export default UserProfile;