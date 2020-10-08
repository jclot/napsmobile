import React from 'react';
import {Text, View, TouchableOpacity, Linking, StyleSheet} from 'react-native';


function AboutMe({ navigation }) {

    return (

        <View>
        <Text>
            Hi About Me
        </Text>
        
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


export default AboutMe;