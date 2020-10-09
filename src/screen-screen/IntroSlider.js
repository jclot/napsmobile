import React, {useState} from 'react';
import {StatusBar, SafeAreaView, ScrollView, View, Text, Image, ImageBackground, StyleSheet, PixelRatio, Dimensions, TouchableOpacity} from 'react-native'
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js'

export default function IntroSlider({ navigation }) {
    
    const { width, height } = Dimensions.get('window');


    return (
      <>
      <ImageBackground source={require('../assets/WhiteBG3.png')} style={styles.image} fadeDuration={10000}>
        <StatusBar  />
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView
            style={{ flex: 1, marginTop: 30 }}
            horizontal={true}
            scrollEventThrottle={16}
            pagingEnabled={true}
          >
            <View style={{ width, height }}>
              <Image source={require('../assets/unDraw/undraw_shopping_eii3.png')} style={styles.imageStyle} />
              <View style={styles.wrapper}>
                <Text style={styles.header}>Welcome to Napspho</Text>
                <Text style={styles.paragraph}>Hello, scroll your finger to the left to see all the information about Napspho.</Text>
              </View>
              <Image source={require('../assets/unDraw/undraw_girl_just_wanna_have_fun_9d5u.png')} style={styles.imageStyle} />
            </View>
            <View style={{ width, height }}>
              <Image
                source={require('../assets/unDraw/undraw_Online_shopping_re_k1sv.png')}
                style={styles.imageStyle}
              />
              <View style={styles.wrapper}>
                <Text style={styles.header}>What is Napspho?</Text>
                <Text style={styles.paragraph}>This application allows you to see yourself in the best clothes of the world by just taking a picture of your body and editing it. {"\n"} {"\n"} {"\n"} Even this app can choose the best outfit for you according to the information you give us.</Text>
              </View>
            </View>
            <View style={{ width, height }}>
              <Image
                source={require('../assets/unDraw/undraw_web_shopping_dd4l.png')}
                style={styles.imageStyle}
              />
              <View style={styles.wrapper}>
                <Text style={styles.header}>How it works?</Text>
                <Text style={styles.paragraph}>You only have to take a picture of your feet or any other part of your body and then edit it seeing all the styles of clothes that exist in this application.</Text>
              </View>
              <Image
                source={require('../assets/unDraw/undraw_eco_conscious_1y58.png')}
                style={styles.imageStyle}
              />
            </View>
            <View style={{ width, height }}>
              <Image
                source={require('../assets/unDraw/undraw_window_shopping_b96y.png')}
                style={styles.imageStyle}
              />
              <View style={styles.wrapper}>
                <Text style={styles.header}>Help & Info</Text>
                <Text style={styles.paragraph}>If you need more help or want to report a problem in the app please go to our website.</Text>
              </View>
              <Image
                source={require('../assets/unDraw/undraw_fashion_photoshoot_mtq8.png')}
                style={styles.imageStyle}
              />
            </View>
            <View style={{ width, height }}><Image
                source={require('../assets/unDraw/undraw_mobile_encryption_cl5q.png')}
                style={styles.imageStyle}
              />
              <View style={styles.wrapper}>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.header}>Finish!</Text>
                </TouchableOpacity>
                <Text style={styles.paragraph}>Thank you for registering for this application. {"\n"}{"\n"} <Text style={{fontWeight: 'bold'}}>Click the title "Finish" to Log In and start editing all your photos!</Text></Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
        </ImageBackground>
      </>
    );
  };

  
  const styles = StyleSheet.create({
    imageStyle: {
      height: PixelRatio.getPixelSizeForLayoutSize(170),
      width: '100%',
      marginTop: 20
    },
    wrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 30,
      color: 'salmon'
    },
    header: {
      fontSize: 30,
      fontWeight: '600',
      marginBottom: 20,
      color: 'salmon'
    },
    paragraph: {
      fontSize: 17,
      color: 'salmon',
      fontWeight: "500",
      marginLeft: 15,
      marginRight: 15,
      textAlign: 'center',
    },
    image: {
    flex: 1
    },
    login_icon: {

        marginTop: 25

    }
  });