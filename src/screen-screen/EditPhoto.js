import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';


function EditPhoto({ navigation }) {

    return (

        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
    <ScrollView style={styles.background_edit}>
        <View>
        <Text style={styles.edit}>Edit</Text>
        </View>
    </ScrollView>
    </TouchableOpacity>

    );

}

const styles = StyleSheet.create({

    edit: {

        color: 'black',
        fontWeight: 'bold',
        fontSize: 100
        

    }, 

    

})




export default EditPhoto;