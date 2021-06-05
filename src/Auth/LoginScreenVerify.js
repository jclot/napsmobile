import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert,  ImageBackground, ScrollView, KeyboardAvoidingView, ActivityIndicator } from 'react-native';
import firebase from './firebase.js';


export default class LoginScreenVerify extends Component {


    constructor() {
      super();
      this.state = {
        email: '',
        password: '',
      }
    }

    updateLoginSettings = () => {

        firebase.auth().onAuthStateChanged((user) => {
      if(user) {
         this.props.navigation.navigate('UserProfile');
      } else {
        return null;
      }
    });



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
        .signInWithEmailAndPassword(firebase.auth().currentUser.email, this.state.password)
        .then((res) => {
          console.log(res)
          console.log('User Re-Authenticate successfully!')
          this.setState({
            email: '',
            password: ''
          })
          this.props.navigation.navigate('UserProfile')
        })
        .catch(error => this.setState({ errorMessage: Alert.alert(error.message)    }))

      }
    }


    render() {

        this.updateLoginSettings()

        return (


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
            placeholder= {firebase.auth().currentUser.email}
            value={this.state.email}
            onChangeText={(val) => this.updateInputVal(val, 'email')}
            placeholderTextColor="gray"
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
            placeholderTextColor="gray"
            autoCorrect={true}
          />

          {/* Log In button, redirect to Home */}

          <Button
            color="salmon"
            title="Log In"
            onPress={() => this.userLogin()}
          />

          <Button
            color="black"
          title="Go Profile"
          onPress={() => this.props.navigation.navigate("UserProfile")}

          />


           </View>
    </ScrollView>
    </KeyboardAvoidingView>
      );
    }
  }

  const styles = StyleSheet.create({

    container: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      marginTop: 160

    },
    inputStyle: {
        borderColor: 'salmon',
        borderWidth: 2,
        height: 40,
        margin: 13,
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'gray',
        width: 350,
        alignSelf: 'center'


    },
    loginText: {
      color: 'salmon',
      marginTop: 25,
      textAlign: 'center',
      fontWeight: "500"
    },

    loginTextForgot: {
      color: 'salmon',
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
    color: 'black',
    fontWeight: "600",
    textAlign: "center"

    },

    hr: {

    borderBottomColor: 'black',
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
