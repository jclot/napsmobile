import React from 'react';
import {Text, View, TouchableOpacity, StyleSheet} from 'react-native';
import firebase from 'firebase'

function UserProfile({ navigation }) {

    return (

        <View>
            <TouchableOpacity onPress={() => {firebase.auth().signOut(); navigation.navigate('InstructionsScreen');}}>
                <Text>Log out</Text>
            </TouchableOpacity>
        </View>


    );

}




export default UserProfile;