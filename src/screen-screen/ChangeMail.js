import React from 'react';
import { View, Text, Button, TouchableOpacity, ScrollView, StyleSheet, TextInput} from 'react-native'
import firebase from 'firebase'


function ChangeMail() {

    const user = firebase.auth().currentUser;

    const [value, setValue] = React.useState("")
    const [oldPass, setOldPass] = React.useState("")
    const [oldMail, setOldMail] = React.useState("")

    const updateMail = () => {

        user.updateEmail(value)
        .then(function(){

            alert("Successfully update the email!");

        }).catch(function (err){

            alert(err);

        })



    }


return (

    <ScrollView scrollEnabled={false} keyboardShouldPersistTaps='handled' style={{marginTop: 50}}>

    <View style={styles.text_input_back}>
    <Text style={styles.title_outfit_form}>Change Mail</Text>
    <View style={styles.hr}></View>



     {/* <TextInput
     style={styles.text_input}
    //  onChangeText={ (value) => setAgeInput(value )}
    //  value={value}
     placeholder={'Enter your age'}
     /> */}


     <TextInput
     style={styles.text_input}
     onChangeText={setValue}
     value={value}
     keyboardType='email-address'
     placeholder="Enter your new E-mail"
     placeholderTextColor="gray"
     />

     <TextInput
     style={styles.text_input}
     onChangeText={setOldPass}
     value={oldPass}
     placeholder="Enter your old password."
     placeholderTextColor="gray"
     />

     <TextInput
     style={styles.text_input}
     onChangeText={setOldMail}
     value={oldMail}
     keyboardType='email-address'
     placeholder="Enter your old E-mail"
     placeholderTextColor="gray"
     />





     {/* change the user mail button */}

    <View style={styles.done_button}>
        <TouchableOpacity onPress={() => updateMail(value)}>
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
        alignSelf: "center"



      }



})


export default ChangeMail;
