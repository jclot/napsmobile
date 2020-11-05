import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert,  ImageBackground, ScrollView, KeyboardAvoidingView } from 'react-native';
import firebase from './firebase.js';


export default class LoginScreen extends Component {

  

    constructor() {
      super();
      this.state = { 
        email: '', 
        password: '',
      }
    }

    updateInputVal = (val, prop) => {
      const state = this.state;
      state[prop] = val;
      this.setState(state);
    }
  
    userLogin = () => {
      if(this.state.email === '' && this.state.password === '') {
        Alert.alert('Enter details to signin!')
      } else {
        
        firebase
        .auth()
        .signInWithEmailAndPassword(this.state.email, this.state.password)
        .then((res) => {
          console.log(res)
          console.log('User logged-in successfully!')
          this.setState({
            email: '', 
            password: ''
          })
          this.props.navigation.navigate('Home')
        })
        .catch(error => this.setState({ errorMessage: Alert.alert(error.message)    }))
          
      }
    }


    render() {
      
          
      return (

    <ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>
    
    <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height" }
    style={styles.KeyboardAvoidingView}>
    
    
    <ScrollView style={styles.container} scrollEnabled={false} keyboardShouldPersistTaps='handled'>
    <View style={styles.container}> 

      <View style={styles.title_back}>

        <Text style={styles.text_title}>
          Log In
        </Text>
          <View View style={styles.hr}></View>

      </View> 


          <TextInput
            style={styles.inputStyle}
            placeholder="Email"
            value={this.state.email}
            onChangeText={(val) => this.updateInputVal(val, 'email')}
            placeholderTextColor="white"
            autoCorrect={true}
            keyboardType='email-address'
          />


          <TextInput
            style={styles.inputStyle}
            placeholder="Password"
            value={this.state.password}
            onChangeText={(val) => this.updateInputVal(val, 'password')}
            maxLength={15}
            secureTextEntry={true}
            placeholderTextColor="white"
            autoCorrect={true}
          />   

          {/* Log In button, redirect to Home */}

          <Button
            color="white"
            title="Log In"
            onPress={() => this.userLogin()}
          />  


          <Text 
            style={styles.loginText}
            onPress={() => this.props.navigation.navigate('Register')}>
            Don't have account? Click here to Sign Up
          </Text>  

          <Text 
            style={styles.loginTextForgot}
            onPress={() => this.props.navigation.navigate('ForgotPassword')}>
            Forgot your password?
          </Text> 

    </View>
    </ScrollView>
    </KeyboardAvoidingView>
    </ImageBackground>
      );
    }
  }
  
  const styles = StyleSheet.create({

    container: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      marginTop: 135
  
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
    loginText: {
      color: 'white',
      marginTop: 25,
      textAlign: 'center',
      fontWeight: "500"
    },

    loginTextForgot: {
      color: 'white',
      marginTop: 18,
      textAlign: 'center',
      fontWeight: "500"
    },

    preloader: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'white'
    },

    image: {

        flex: 1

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

    KeyboardAvoidingView: {
      flex: 1
    }

  });