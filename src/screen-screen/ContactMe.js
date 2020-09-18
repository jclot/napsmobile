import React from 'react';
import {Text, View, TouchableOpacity, Linking, StyleSheet} from 'react-native';


function ContactMe() {

    return (

        <View>
        <Text style={{textAlign: 'center'}}>
            {"\n"}
            <Text style={{ fontSize: 25, fontWeight: 'bold', textAlign: 'center'}}>Contact Me</Text>
            {"\n"}
            {"\n"}
            If you want to contact me, press the button below that will redirect to your phone's email application.
        </Text>
        <TouchableOpacity onPress={() => Linking.openURL('mailto:juliclot123@gmail.com?subject=Your Title&body=What you want to say me?')}>
        <Text style={styles.mailto}>Juliclot123@gmail.com</Text>
        </TouchableOpacity>
        
        </View>


    );

}

const styles = StyleSheet.create({


    mailto: {

        paddingTop: 25,
        fontSize: 13,
        color: "salmon",
        textAlign: "center"

    },
 

})


export default ContactMe;