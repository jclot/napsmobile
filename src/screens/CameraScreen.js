import React, { useState, useEffect, } from 'react';
import { Text, View, TouchableOpacity, Vibration, StatusBar, SafeAreaView, ImageBackground, Button, Modal, TouchableHighlight, StyleSheet, FlatList } from 'react-native';
import { Camera } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';




export default function CameraScreen({ navigation }) {


  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [flash, setFlash] = useState(Camera.Constants.FlashMode.off);
  const [autoFocus, setAutoFocus] = useState(Camera.Constants.AutoFocus.off);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const isFocused = useIsFocused();
  const [ data, setData ] = useState([]);
  let photo;

  useEffect(() => {

    fetch("https://raw.githubusercontent.com/Stupidism/goat-sneakers/master/api.json")
    .then((response) => response.json())
    .then((json) => setData(json.sneakers))
    .catch((error) => console.error(error))
    .finally(() => setLoading(false));


  }, [])

 
  const _focusAwareStatusBar = (props) => {

    return isFocused ? <StatusBar {...props} /> : null;
  }

  const __retakePicture = () => {
    setCapturedImage(null)
    setPreviewVisible(false)
   
  }

  const __savePicture = () => {

    setCapturedImage(null)
    setPreviewVisible(false)
    navigation.navigate('Home');


  }

  const _makeVibrate = (val) => {

    Vibration.vibrate([val]);

  }

  // const _getPhoto = () => {

  //   photo.uri


  // }

  const CameraPreview = ({photo}) => {
    console.log('sdsfds', photo)
    return (

     
      <View
        style={{
          backgroundColor: 'black',
          flex: 1,
         
          
        }}
      >

      
      
        <ImageBackground
          source={{uri: photo && photo.uri}}
          style={{
            flex: 1,
          }}
        >

        
        <View style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'flex-start', marginBottom: 650, marginLeft: 20 }}>
        <TouchableOpacity onPress={() => __retakePicture()} style={{backgroundColor: 'rgba(32, 32, 32, 0.45)', borderRadius: 10, padding: 10}}>
        <Ionicons name="md-camera" size={28} color="salmon" />
        </TouchableOpacity>
        </View>
        
        
        <View style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'flex-start', marginBottom: 650, marginLeft: 350}}>
        <TouchableOpacity onPress={() => __savePicture()} style={{backgroundColor: 'rgba(32, 32, 32, 0.45)', borderRadius: 10, padding: 10}}>
        <Ionicons name="ios-add-circle" size={28} color="salmon" />
        </TouchableOpacity>
        </View>
        
        

        </ImageBackground>
        
        <View style={{justifyContent: 'flex-end', marginBottom: 90, borderRadius: 10000000}}></View>  
      </View>
      
    )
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




  return (
  
    <View style={{ flex: 1 }}>
      <_focusAwareStatusBar barStyle='light-content' />
      {previewVisible && capturedImage ? (
            <CameraPreview photo={capturedImage}  />
          ) : (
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
          
          <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
        
          {/* <FlatList
          data={data}
          keyExtractor={({ id }, index) => id}
          renderItem={({ item }) => (
            <Text style>{item.brand_name}, {item.category}</Text>
          )}
        /> */}

            <TouchableOpacity
              style={{ ...styles.openButton, backgroundColor: "salmon" }}
              onPress={() => {
                setModalVisible(!modalVisible);
              }}
            >
              <Text style={styles.textStyle}>Hide Modal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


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

          <TouchableOpacity style={{alignSelf: 'center', marginBottom: 150}} onPress={async() => {
            if(cameraRef){
              photo = await cameraRef.takePictureAsync();
              // photo = MediaLibrary.saveToLibraryAsync(photo.uri)
              console.log('photo', photo);
              // navigation.navigate('Library', { screen: 'Edit'});
              setPreviewVisible(true)
              setCapturedImage(photo)
              
            } 
          }} onLongPress={() => {setModalVisible(true), _makeVibrate(50)} }>
          
            <View style={{ 
               borderWidth: 2.5,
               borderRadius:"50%",
               borderColor: 'white',
               height: 50,
               width:  50,
               display: 'flex',
               justifyContent: 'center',
               alignItems: 'center',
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
        )}
   </View>
  );
} 


const styles = StyleSheet.create({

  centeredView: {
    
    marginTop: 50
  },
  modalView: {
    margin: 20,
    backgroundColor: "rgba(32, 32, 32, 0.45)",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  openButton: {
    
    borderRadius: 20,
    padding: 10,
    elevation: 2
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    color: "white"
  }


})