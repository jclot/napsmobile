import React from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Linking from 'expo-linking';

function AboutMe() {

    return (

        <View style={{marginTop: 100}}>

        <Text style={{textAlign: 'center'}}>
            {"\n"}
            My name is Julian Clot, I'am 16 years old, creator of this application and other programs like quizSV, {"\n"} {"\n"} I have been programming for 4 years and I specialize mainly in mobile and web development.
    <TouchableOpacity style={{textAlign: 'center'}} onPress={() => Linking.openURL('https://quizsv.vercel.app')}>
        <Text style={{color: 'salmon'}}>
        {"\n"}  https://quizsv.vercel.app
        </Text>
    </TouchableOpacity>
        </Text>

        {/* contact button, redirect to phone email app of the user */}

        <TouchableOpacity onPress={() => Linking.openURL('mailto:napspho@gmail.com?subject=Your Title&body=What you want to say me?')} style={styles.card}>
            <Text style={styles.mailto}>napspho@gmail.com</Text>
        </TouchableOpacity>

        </View>


)};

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



export default AboutMe;
