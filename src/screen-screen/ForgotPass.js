import React from 'react';
import {Text, View, TouchableOpacity, ScrollView, StyleSheet, ImageBackground, TextInput, Button} from 'react-native';
import firebase from 'firebase'

function ForgotPasswordScreen() {

    const [email, setEmail] = React.useState()
    
    const forgotPass = (email) => {

        firebase
        .auth()
        .sendPasswordResetEmail(email)
        .then(function (user) {

            alert('Check your email...');

        }).catch(function (err) {

            alert(err);

        }) 

    }

    return (

      <ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>
    
          <ScrollView style={styles.container} scrollEnabled={false}>
    
        <View style={styles.container}>
        {/* <TextInput
            style={styles.inputStyle}
            placeholder="Name"
            // value={this.state.displayName}
            // onChangeText={(val) => this.updateInputVal(val, 'displayName')}
            placeholderTextColor="white"
            autoCorrect={true}
          />       */}

        <View style={styles.title_back}>
              <Text style={styles.text_title}>
                Forgot Password
              </Text>
            <View View style={styles.hr}></View>
        </View> 


          <TextInput
            style={styles.inputStyle}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="white"
            autoCorrect={true}
            keyboardType='email-address'
          />

          {/* forgot pass button and send email to the user */}

          <Button
            color="white"
            title="Send Email"
            onPress={() => forgotPass(email)}
          /> 

          {/* <TextInput
            style={styles.inputStyle}
            placeholder="Password"
            value={this.state.password}
            // onChangeText={(val) => this.updateInputVal(val, 'password')}
            maxLength={15}
            secureTextEntry={true}
            placeholderTextColor="white"
            autoCorrect={true}
            keyboardType='visible-password'
          />  */}
          
        </View>


        </ScrollView>

    </ImageBackground>    
    );

}

const styles = StyleSheet.create({

        image: {

        flex: 1

        },

        inputStyle: {

        borderColor: 'white',
        borderWidth: 2,
        height: 40,
        margin: 20,
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'white',
        
    
        },

        container: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        marginTop: 135
    
        },

        title_back: {

        alignSelf: 'center'
    
        },
        
    
        text_title: {
    
        fontSize: 30,
        color: 'white',
        fontWeight: "600",
        textAlign: "center"
    
        },

        hr: {
    
        borderBottomColor: 'white',
        borderBottomWidth: 4,
        borderRadius: 20,
        paddingTop: 20,
        width: 200,
        alignSelf: 'center',
        marginBottom: 20
          
          },

})


export default ForgotPasswordScreen;