import React, {useState, Component} from 'react';
import { StyleSheet, View, Text, TextInput, Alert, ScrollView, ImageBackground, Button, KeyboardAvoidingView } from 'react-native';
import firebase from '../Auth/firebase.js'

export default class RegisterScreen extends Component {
  
    constructor() {
      super();
      this.state = { 
        displayName: '',
        email: '', 
        password: '',
      }
    }
  
    updateInputVal = (val, prop) => {
      const state = this.state;
      state[prop] = val;
      this.setState(state);
    }
  
    registerUser = () => {
      if(this.state.email === '' && this.state.password === '') {
        Alert.alert('Enter details to signup!')
      } else {
        firebase
        .auth()
        .createUserWithEmailAndPassword(this.state.email, this.state.password)
        .then((response) => {
          response.user.updateProfile({
            displayName: this.state.displayName
          })
          console.log('User registered successfully!')
          this.setState({
            displayName: '',
            email: '', 
            password: ''
          })
           this.props.navigation.navigate('Intro');
        })
        .catch(error => this.setState({ errorMessage: Alert.alert(error.message) }))
        
      }
    }
  
    render() {
         
      return (
        
    <ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.KeyboardAvoidingView}>
    <ScrollView style={styles.container} keyboardShouldPersistTaps='handled'>
    <View style={styles.container}>  
     
      <View style={styles.title_back}>

        <Text style={styles.text_title}>
          Sign Up
        </Text>
          <View View style={styles.hr}></View>

      </View> 

          <TextInput
            style={styles.inputStyle}
            placeholder="Name"
            value={this.state.displayName}
            onChangeText={(val) => this.updateInputVal(val, 'displayName')}
            placeholderTextColor="white"
            autoCorrect={true}
          /> 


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
            keyboardType='visible-password'
          /> 

          {/* Register button, redirect to home */}

          <Button
            color="white"
            title="Sign Up"
            onPress={() => this.registerUser()}
          />
  
          <Text 
            style={styles.loginText}
            onPress={() => this.props.navigation.navigate('Login')}>
            Already Registered? Click here to Log In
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