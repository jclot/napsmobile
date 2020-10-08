import React, {useState} from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, Alert, ScrollView, Keyboard, TouchableWithoutFeedback, ImageBackground } from 'react-native';


function LoginScreen({ navigation }) {

    const [value] = useState();
    const [value2] = useState();
    const [ mailInput, setMailInput ] = useState('');
    const [ passInput, setPassInput ] = useState('');

    const DismissKeyboard = ({ children }) => (
        <TouchableWithoutFeedback 
        onPress={() => Keyboard.dismiss()}> {children}
        </TouchableWithoutFeedback>
        );


    const checkInput = () => {

        if(!mailInput.trim()) {

            Alert.alert('Denied','Please enter your mail.');
            return;

        }else if(!passInput.trim()){

            Alert.alert('Denied','Please enter your password.')
            return;

        } else {
            navigation.navigate('Home')
        }

    }
    

    return (

        
        <ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>

    <ScrollView scrollEnabled={false}>
    
       <View style={styles.text_input_back}>
       <Text style={styles.title_outfit_form}>Login</Text>
       <View style={styles.hr}></View>


    
        <TextInput
        style={styles.text_input}
        onChangeText={ (value) => setMailInput(value )}
        value={value}
        placeholder={'Enter your mail'}
        placeholderTextColor="#fff"
        />

        <TextInput
        style={styles.text_input}
        onChangeText={(value) => setPassInput(value )}
        value={value2}
        placeholder={'Enter your password'}
        placeholderTextColor="#fff"
        />


        <View style={styles.done_button}>
            <TouchableOpacity 
            onPress={checkInput}>
            <Text style={styles.done_button}>Done</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity 
            onPress={() => {navigation.navigate('Image Importing')}}>
            <Text style={styles.done_button}>Skip this shit</Text>
            </TouchableOpacity> */}
            </View>
           
        </View> 

        </ScrollView>
        </ImageBackground>
       
    );

}

const styles = StyleSheet.create({

    image: {
        flex: 1,  
      },
     

    text_input: {

        borderColor: 'white',
        borderWidth: 2,
        height: 40,
        margin: 10,
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'white',
        
    },

    text_input_back: {

        paddingTop: 150

    },

    picker_select: {

        textAlign: 'center',
    },

    title_outfit_form: {

       fontSize: 25,
       fontWeight: 'bold',
       textAlign: 'center',
       color: 'white'
   

    },

    hr: {

        borderBottomColor: 'white',
        borderBottomWidth: 3,
        borderRadius: 1000,
        paddingTop: 10,
        width: 150,
        alignSelf: 'center',
        marginBottom: 20
      
      },
      done_button: {

        marginTop: 10,
        fontSize: 18,
        color: "white",
        textAlign: "center",
        fontWeight: "500",
        alignSelf: "center",
        alignItems: "center"

        

      }

});





export default LoginScreen;
