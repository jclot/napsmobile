import React from 'react';
import {Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';


function EditPhoto() {

    return (

        
    <ScrollView >
        <View>
        <Text style={styles.edit}>Edit bro</Text>
        
        </View>
    </ScrollView>

    );

}

const styles = StyleSheet.create({

    edit: {

        color: 'black',
        fontWeight: 'bold'
        

    }

})




export default EditPhoto;