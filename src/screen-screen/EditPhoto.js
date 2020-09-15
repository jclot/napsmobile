import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';


function EditPhoto() {

    return (

        
    <ScrollView style={styles.background}>
        <View>
        <Text style={styles.edit}>Edit bro</Text>
        </View>
    </ScrollView>

    );

}

const styles = StyleSheet.create({

    background: {

        backgroundColor: 'black'

    },

    edit: {

        color: 'white',
        fontWeight: 'bold'
        

    }

})




export default EditPhoto;