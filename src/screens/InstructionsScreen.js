
import React, {useEffect} from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, Image, Button, ActivityIndicatorComponent} from 'react-native';
import firebase from 'firebase'

function InstructionsScreen({ navigation }) {



  useEffect(() => {
    firebase.auth().onAuthStateChanged((user) => {
      if(user) {
        return navigation.navigate('Home');
      } else {
        return null;
      }
    });

  }, [])


  return (



<ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>

<ScrollView
scrollEnabled={false}>

    <View style={styles.title_back}>
      <Text style={styles.text_title}>
        Welcome to Napspho
        <Image 
          source={require('../assets/Nwnw.png')}
        />
        </Text>
        <View style={styles.hr}></View>
    </View>

    <Text style={styles.text_p}>
      Look at yourself with the best clothing trends.
    </Text>
   
    <View style={styles.button_back}>
    
    {/*redirect to login */}

    <TouchableOpacity
          style={styles.loginScreenButton}
          onPress={() => navigation.navigate('Login')}
          underlayColor='#fff'>
          <Text style={styles.loginText}>Login</Text>
    </TouchableOpacity>

    {/* Redirect to the intro and then register */}

    <TouchableOpacity
          style={styles.loginScreenButton}
          onPress={() => navigation.navigate('Intro')}
          underlayColor='#fff'>
          <Text style={styles.loginText}>Sign Up</Text>
    </TouchableOpacity>


    {/* <Button 
      onPress={() => navigation.navigate('Home')}
      color="white"
      title="Skip for develop"
    /> */}
    
    </View>


    <View style={styles.text_back_ens}>
      <Text style={styles.text_ens}>    
        "You can get what you want if you dress for it."
        {"\n"}
        {"\n"}
        -Edith Head
      </Text>
    </View>
    
    

    
</ScrollView>
</ImageBackground>





  );
}
const styles = StyleSheet.create({


  image: {
    flex: 1,  
  },
 

  iconsright: {

    
    marginTop: 800,
    marginRight: 10,
    marginLeft: 285
    
  },

  iconsleft: {

    marginLeft: 10,
    marginTop: 800,
  
  },

  flex: {
    
    flexDirection: 'row'

  },

  title_back: {

    paddingTop: 80,
    alignSelf: 'center'

  },

  text_title: {

    fontSize: 50,
    color: 'white',
    fontWeight: "600",
    textAlign: "center"

  },

  text_p: {

    marginTop: 80,
    textAlign: "center",
    color: "white",
    fontWeight: "500",
    fontSize: 23,
    marginLeft: 15,
    marginRight: 15

  },

  loginScreenButton:{
    marginRight:40,
    marginLeft:40,
    marginTop: 20,
    paddingTop:10,
    marginBottom: 10,
    paddingBottom:10,
    backgroundColor:'salmon',
    borderRadius:10,
    borderWidth: 2,
    borderColor: '#fff'
  },

  loginText:{
      color:'#fff',
      textAlign:'center',
      paddingLeft: 10,
      paddingRight: 10,
      fontSize: 18,
      fontWeight: "600"
  },

  button_back: {

    marginTop: 100,
    
  },

  image_logo_back: {

    alignSelf: 'center',
    marginTop: 50,
    
    

  },

  hr: {

    borderBottomColor: 'white',
    borderBottomWidth: 4,
    borderRadius: 20,
    paddingTop: 20,
    width: 300,
    alignSelf: 'center',
    marginBottom: 20
  
  },

  text_back_ens: {

    alignSelf: 'center',
    marginTop: 90,
    

  },

  text_ens: {

    
    textAlign: "center",
    color: "white",
    fontWeight: "600",
    fontSize: 15,
    marginLeft: 50,
    marginRight: 50

  }

})


export default InstructionsScreen;
