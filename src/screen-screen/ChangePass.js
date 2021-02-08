import React from 'react';
import { View, Text, Button, TouchableOpacity, ScrollView, StyleSheet, TextInput, ImageBackground} from 'react-native'
import firebase from 'firebase'


export default function ChangePassword() {

    const user = firebase.auth().currentUser;

    const [value, setValue] = React.useState('')
    const [newPass, setNewPass] = React.useState('')

    const userVerifyOldPass = () => {

        user.reauthenticateWithCredential(newPass).then(function() {

            alert('Succefully old password.')

        }).catch(function(err) {

            alert(err)

        })

    }

    const userPassUpdate = () => {

        if(!userVerifyOldPass && value === '') {

            alert('That is not your old password.')

        } else {
        user.updatePassword(value).then(function() {

          alert("Succefully update the password!");

        }).catch(function(err) {

          alert(err);

        });

      }
}

return (




    <ScrollView scrollEnabled={false} keyboardShouldPersistTaps='handled' style={{marginTop: 85}}>

    <View style={styles.text_input_back}>
      <Text style={styles.title_outfit_form}>Change Password</Text>
    <View style={styles.hr}></View>



     {/* <TextInput
     style={styles.text_input}
    //  onChangeText={ (value) => setAgeInput(value )}
    //  value={value}
     placeholder={'Enter your age'}
     /> */}

     <TextInput
     style={styles.text_input}
     onChangeText={setNewPass}
     value={newPass}
     secureTextEntry={true}
     placeholder="Enter your old password"
     placeholderTextColor="gray"
     />


     <TextInput
     style={styles.text_input}
     onChangeText={setValue}
     value={value}
     secureTextEntry={true}
     placeholder="Enter your new password"
     placeholderTextColor="gray"
     />

     {/* Change password of the user button */}

      <View style={styles.done_button}>
        <TouchableOpacity onPress={() => userPassUpdate(value)}>
            <Text style={styles.done_button}>Done</Text>
        </TouchableOpacity>
      </View>

    </View>

    </ScrollView>

    );

}

const styles = StyleSheet.create({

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

    text_input_back: {

        paddingTop: 250

    },

    picker_select: {

        textAlign: 'center',
    },

    title_outfit_form: {

       fontSize: 25,
       fontWeight: 'bold',
       textAlign: 'center',


    },

    hr: {

        borderBottomColor: 'black',
        borderBottomWidth: 3,
        borderRadius: 20,
        paddingTop: 10,
        width: 250,
        alignSelf: 'center',
        marginBottom: 20

      },

      done_button: {

        marginTop: 10,
        fontSize: 18,
        color: "salmon",
        textAlign: "center",
        alignSelf: "center",

      },




})


