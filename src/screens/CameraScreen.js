import React, { useState, useEffect, } from 'react';
import { Text, View, TouchableOpacity, Vibration, StatusBar, ImageBackground,  Modal, StyleSheet, Image } from 'react-native';
import { Camera } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';
import { FlatGrid } from 'react-native-super-grid';
import { BlurView } from 'expo-blur';
export default function CameraScreen({ navigation }) {


  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [flash, setFlash] = useState(Camera.Constants.FlashMode.off);
  const [autoFocus, setAutoFocus] = useState(Camera.Constants.AutoFocus.off);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalImageVisible, setModalImageVisible] = useState(false);
  const [modalDetailsShoes, setModalDetailsShoes] = useState(false);
  const isFocused = useIsFocused();
  const [data, setData] = useState([]);

  let photo;

  const _focusAwareStatusBar = (props) => {

    return isFocused ? <StatusBar {...props} /> : null;
  }
  // --------------------------------- https://rapidapi.com/tg4-solutions-tg4-solutions-default/api/v1-sneakers/
  useEffect(() => {
    fetch("https://raw.githubusercontent.com/Stupidism/goat-sneakers/master/api.json")
  .then((response) => response.json())
  .then((json) => setData(json))
  .catch((error) => console.error(error))
  }, []);

  // ---------------------------------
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

  const CameraPreview = ({photo}) => {
    console.log('Image taken', photo)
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
        }}>
          
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
             <FlatGrid 
             horizontal
             itemDimension={20}
             data={data.sneakers}
             style={styles.gridView}
             spacing={70}
             staticDimension={20}
             renderItem={({ item }) => (
              
              <View style={[styles.itemContainer, { backgroundColor: 'salmon' }]}>
              <Text style={styles.itemName}>{item.brand_name}</Text>
              <Text style={styles.itemCode}>{item.name}</Text>
              <Text style={styles.itemCode}>{item.gender}</Text>
              
              <View style={styles.patternEqual}> 
              <TouchableOpacity onPress={() => {setModalImageVisible(true)}} style={styles.icon_list}>
              <Ionicons name="ios-expand" size={26} color="white" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.icon_list}>
              <Ionicons name="ios-add-circle" size={26} color="white" />
              </TouchableOpacity>
              {/* <TouchableOpacity onPress={() => {setModalDetailsShoes(true)}} style={styles.icon_list}>
              <Ionicons name="ios-albums" size={26} color="white" />
              </TouchableOpacity> */}
              </View>
               
                <Modal
                animationType="fade"
                transparent={true}
                visible={modalImageVisible}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                }}>
                <BlurView tint='dark' intensity={100} style={[StyleSheet.absoluteFill, styles.nonBlurredContent]}>
                <TouchableOpacity activeOpacity={0.1} onPress={() => {
                    setModalImageVisible(!modalImageVisible);
                  }}>
                <Image 
                style={styles.imageShoes}
                source={{uri: item.grid_picture_url}}
                />
                </TouchableOpacity>
                  </BlurView>
                </Modal>

                <Modal
                animationType="fade"
                transparent={true}
                visible={modalDetailsShoes}
                onRequestClose={() => {
                  Alert.alert("Modal has been closed.");
                }}>
                <BlurView tint='dark' intensity={100} style={[StyleSheet.absoluteFill, styles.nonBlurredContent]}>
                <TouchableOpacity activeOpacity={0.1} onPress={() => {
                    setModalDetailsShoes(!modalDetailsShoes);
                  }} style={{backgroundColor: 'salmon', marginTop: 280, color: 'white', alignSelf: 'center', width: 350, height: 350, borderRadius: 6}}>
                  <Text style={{color: 'white', textAlign: 'center', fontWeight: '900', margin: 15, marginTop: 35}}>Details of the {item.name}</Text>
                  <Text style={{color: 'white', textAlign: 'center', fontWeight: '700', margin: 10}}>Price: </Text>
                  <Text style={{color: 'white', textAlign: 'center', fontSize: 13}}>{item.retail_price_cents}$</Text>
                  <Text style={{color: 'white', textAlign: 'center', fontWeight: '700', margin: 10}}>Realease Date: </Text>
                  <Text style={{color: 'white', textAlign: 'center'}}>{item.release_year}</Text>
                  <Text style={{color: 'white', textAlign: 'center', fontWeight: '700', margin: 10}}>Category: </Text>
                  <Text style={{color: 'white', textAlign: 'center'}}>{item.category}</Text>
                  <Text style={{color: 'white', textAlign: 'center', fontWeight: '700', margin: 10}}>Designer: </Text>
                  <Text style={{color: 'white', textAlign: 'center'}}>{item.designer}</Text>
                </TouchableOpacity>
                  </BlurView>
                </Modal>
              </View>
             )}
             />

            <TouchableOpacity
              style={{ ...styles.openButton, backgroundColor: "salmon", marginTop: 10 }}
              onPress={() => {
                setModalVisible(!modalVisible);
              }}
            >
              <Text style={styles.textStyle}>Close</Text>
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
          }} onLongPress={() => {setModalVisible(true), _makeVibrate(1)} }>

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
    padding: 20,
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
    textAlign: "center",
  },
  buttonCloseStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
    color: "white"
  },
  textStyleList: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    backgroundColor: "salmon"
  },
  gridView: {
    // margin: 0 
    flex: 0,
  },
  itemContainer: {
    justifyContent: 'flex-end',
    borderRadius: 6,
    padding: 25,
    
  },
  itemName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '800',
  },
  itemCode: {
    fontWeight: '600',
    fontSize: 12,
    color: '#fff',
    marginTop: 10
  },
  imageShoes: {
    borderRadius: 6,
    marginTop: 280,
    width: 350,
    height: 350,
    resizeMode: 'contain',
    backgroundColor: 'salmon',
    alignSelf: 'center'
  },
  absolute: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0
  },
  patternEqual: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  icon_list: {

      marginRight: 20

  }
})
