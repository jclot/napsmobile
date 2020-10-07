import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, Image} from 'react-native';

function InstructionsScreen({ navigation }) {

  return (



<ImageBackground source={require('../assets/LnScreen.jpg')} style={styles.image} fadeDuration={10000}>

<ScrollView
scrollEnabled={false}>

    <View style={styles.title_back}>
      <Text style={styles.text_title}>
        Welcome to Napspho
      </Text>
    </View>
    <Text style={styles.text_p}>
      Look at yourself with the best clothing trends.
    </Text>
    <View style={styles.button_back}>
    <TouchableOpacity
          style={styles.loginScreenButton}
          onPress={() => navigation.navigate('Home')}
          underlayColor='#fff'>
          <Text style={styles.loginText}>Login</Text>
    </TouchableOpacity>
    <TouchableOpacity
          style={styles.loginScreenButton}
          onPress={() => navigation.navigate('Home')}
          underlayColor='#fff'>
          <Text style={styles.loginText}>Register</Text>
    </TouchableOpacity>
    <TouchableOpacity
          style={styles.loginScreenButton}
          onPress={() => navigation.navigate('Home')}
          underlayColor='#fff'>
          <Text style={styles.loginText}>Help</Text>
    </TouchableOpacity>
    </View>
    {/* <View style={styles.image_logo_back}>
      <Image source={require('../assets/Nw.png')} style={styles.image_logo}/>


    </View> */}

    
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

    marginTop: 50,
    textAlign: "center",
    color: "white",
    fontWeight: "500",
    fontSize: 23,
    marginLeft: 10,
    marginRight: 10

  },

  loginScreenButton:{
    marginRight:40,
    marginLeft:40,
    marginTop: 20,
    paddingTop:10,
    marginBottom: 20,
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
      fontWeight: "500"
  },

  button_back: {

    marginTop: 100,
    
  },

  image_logo_back: {

    alignSelf: 'center',
    


  }

})


export default InstructionsScreen;
