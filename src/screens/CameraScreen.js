import React, { useState, useEffect, } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { Camera } from 'expo-camera';
import * as FaceDetector from 'expo-face-detector';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import { StatusBar } from 'expo-status-bar'




export default function CameraScreen({ navigation }) {


  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null)
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [flash, setFlash] = useState(Camera.Constants.FlashMode.off);


useEffect(() => {
    (async () => {
      const { status } = await Camera.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

if (hasPermission === null) {
    return <View />;
  }

if (hasPermission === false) {

    return (
 
      <TouchableOpacity onPress={() => alert("You don't have access to this camera.")}>
      <Text style={{ 
        color: '#CECECE',
        fontSize: 13,
        textAlign: 'center',
        marginTop: 440,
        margin: 17,
        paddingBottom: 30}}>You don't have access to this camera please go to settings and allow it. </Text> 
      </TouchableOpacity>
    )
  }

  const _toggleFlash = () => {

    setFlash(
      flash === Camera.Constants.FlashMode.off
        ? Camera.Constants.FlashMode.on
        : Camera.Constants.FlashMode.off
    );
  };



  return (
    <View style={{ flex: 1 }}>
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

          <TouchableOpacity onPress={() => _toggleFlash()} style={{
              
              alignSelf: 'center',
              paddingLeft: 160,
              marginBottom: 25

            }}>
            
            <Ionicons 
            name={
              flash === Camera.Constants.FlashMode.on
              ? "ios-flash"
              : "ios-flash"
            } 
            size={45} 
            color="salmon" 

            />

            
          </TouchableOpacity>


          <TouchableOpacity
            style={{
              
              alignSelf: 'center',
              paddingLeft: 160,

            }}
            onPress={() => {
              setType(
                type === Camera.Constants.Type.back
                  ? Camera.Constants.Type.front
                  : Camera.Constants.Type.back
              );
            }}>
            
            <Ionicons name="ios-reverse-camera" size={45} color="salmon" />
          </TouchableOpacity>


          <TouchableOpacity style={{alignSelf: 'center',}} onPress={async() => {
            if(cameraRef){
              this.photo = await cameraRef.takePictureAsync();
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
               marginBottom: 100,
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
      </Camera>
      
    </View>
  );
}