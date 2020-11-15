import React from 'react';
import {Text, View, TouchableOpacity, Linking, StyleSheet} from 'react-native';


function ContactMe() {

    return (

        <View style={{marginTop: 100}}>

        <Text style={{textAlign: 'center'}}>
            {"\n"}
            <Text style={{ fontSize: 25, fontWeight: 'bold', textAlign: 'center'}}>Contact Me</Text>
            {"\n"}
            {"\n"}
            If you want to contact me, press the button below that will redirect to your phone's email application.
        </Text>

        {/* contact button, redirect to phone email app of the user */}

        <TouchableOpacity onPress={() => Linking.openURL('mailto:napspho@gmail.com?subject=Your Title&body=What you want to say me?')} style={styles.card}>
            <Text style={styles.mailto}>napspho@gmail.com</Text>
        </TouchableOpacity>
        
        </View>


    );

}

const styles = StyleSheet.create({


    mailto: {

  
        fontSize: 15,
        color: "salmon",
        textAlign: "center",
        padding: 5
    },

    card: {
        backgroundColor: '#fff',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#333',
        shadowOpacity: 0.3,
        shadowRadius: 1,
        marginHorizontal: 50,
        marginVertical: 6,  
        borderRadius: 5,
        marginTop: 20
      
      },


})


export default ContactMe;