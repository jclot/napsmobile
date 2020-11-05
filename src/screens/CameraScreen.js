import React, { useState, useEffect, } from 'react';
import { Text, View, TouchableOpacity, Vibration, StatusBar, SafeAreaView } from 'react-native';
import { Camera } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import * as MediaLibrary from 'expo-media-library';

export default function CameraScreen({ navigation }) {


  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null)
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [flash, setFlash] = useState(Camera.Constants.FlashMode.off);
  const [autoFocus, setAutoFocus] = useState(Camera.Constants.AutoFocus.off)
  const isFocused = useIsFocused();
 

  const _focusAwareStatusBar = (props) => {

    return isFocused ? <StatusBar {...props} /> : null;
  }

  const _makeVibrate = () => {

    Vibration.vibrate([50]);

  }

  

useEffect(() => {
    (async () => {
      const { status } = await Camera.requestPermissionsAsync();
      setHasPermission(status === 'granted');
      if(status !== 'granted') {

        alert('Sorry, we need camera roll permissions to make this work!');
      }
    })();
  }, []);

if (hasPermission === null) {
    return <View />;
  }

if (hasPermission === false) {

    // return (
 
    //   <TouchableOpacity onPress={() => alert("You don't have access to this camera.")}>
    //   <Text style={{ 
    //     color: '#CECECE',
    //     fontSize: 13,
    //     textAlign: 'center',
    //     marginTop: 440,
    //     margin: 17,
    //     paddingBottom: 30}}>You don't have access to this camera please go to settings and allow it. </Text> 
    //   </TouchableOpacity>
    // )
  }

  const _toggleFlash = () => {

    setFlash(
      flash === Camera.Constants.FlashMode.off
        ? Camera.Constants.FlashMode.on
        : Camera.Constants.FlashMode.off
    );
  };

  const _toggleAutoFocus = () => {

    setAutoFocus(
      autoFocus === Camera.Constants.AutoFocus.off
        ? Camera.Constants.AutoFocus.on
        : Camera.Constants.AutoFocus.off
    );
  };

  const _saveToLibrary = () => {

    MediaLibrary.saveToLibraryAsync(cameraRef.uri);

  }



  return (
  
    <View style={{ flex: 1 }}>
      <_focusAwareStatusBar barStyle='light-content' />
      <Camera 
        flashMode={flash}
        style={{ flex: 1 }} type={type} ref={ref => {
        setCameraRef(ref) 
        
        
 }}>

        <View
          style={{
            flex: 1,
            backgroundColor: 'transparent',
            justifyContent: 'flex-end',
            
            

          }}>

          <View style={{backgroundColor: 'black', justifyContent: 'flex-end', marginTop: 800, borderTopEndRadius: 20, borderTopStartRadius: 20}}>

          {/* Toggle the flash button */}

          <View style={{backgroundColor: 'rgba(32, 32, 32, 0.45)', alignSelf: 'center', marginLeft: 100, borderRadius: 10, paddingBottom: 10, paddingTop: 10, paddingRight: 5, paddingLeft: 5}}>
          
          <TouchableOpacity 
          onPress={() => _toggleFlash()} 
          // onPressIn={_makeVibrate} 
          style={{
               
              
              marginBottom: 20,
              alignSelf: 'flex-end',
              marginRight: 7
             
            }}>
            
            <Ionicons 
            name={
              flash === Camera.Constants.FlashMode.on
              ? "ios-flash"
              : "ios-flash-off"
            } 
            size={40} 
            color="salmon" 

            />

            
          </TouchableOpacity>

          {/* Front, Back button */}

          <TouchableOpacity
            style={{
              
              alignSelf: 'flex-end',
              marginRight: 3
              
              

            }}
            onPress={() => {
              setType(
                type === Camera.Constants.Type.back
                  ? Camera.Constants.Type.front
                  : Camera.Constants.Type.back
              );
            }}
            >
            
            <Ionicons 
            name="ios-reverse-camera" 
            size={40} 
            color="salmon" />

          </TouchableOpacity>

          {/* AutoFocus button */}

          <TouchableOpacity
            style={{
              
              
              alignSelf: 'flex-end',
              marginTop: 20
              

            }}
            onPress={() => _toggleAutoFocus()}
            // onPressIn={_makeVibrate}
            >
            
            <Ionicons name={
              autoFocus === Camera.Constants.AutoFocus.on
              ? "ios-eye"
              : "ios-eye-off"
            } 
             size={40} 
             color="salmon" />

          </TouchableOpacity>
          </View>

          {/* take picture button */}

          <TouchableOpacity style={{alignSelf: 'center',}} onPress={async() => {
            if(cameraRef){
              const photo = await cameraRef.takePictureAsync();
              console.log('photo', photo);
              
            } 
          }}>
          
            <View style={{ 
               borderWidth: 2.5,
               borderRadius:"50%",
               borderColor: 'white',
               height: 50,
               width:  50,
               display: 'flex',
               justifyContent: 'center',
               alignItems: 'center',
               marginBottom: 150,
               color: 'salmon'}}
            >
              <View style={{
                 borderWidth: 2,
                 borderRadius:"100%",
                 borderColor: 'white',
                 height: 40,
                 width:40,
                 backgroundColor: 'salmon',}} >
              </View>
            </View>
          </TouchableOpacity>
        </View>
       </View>
     </Camera>
   </View>
  );
} 