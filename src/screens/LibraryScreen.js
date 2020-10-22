import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView, Image, FlatList } from 'react-native';
import { FlatGrid } from 'react-native-super-grid';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js'
import categories from '../data/shoes.js'




function LibraryScreen({ navigation }) {
  


const [photos, setPhotos] = React.useState([]);
  


  return (

  
   

  <ScrollView>  

      



  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={styles.home_text}>To start viewing your photos here, start by taking a picture of yourself or your clothes in Camera.</Text>
  </View>
  <View>
  <TouchableOpacity 
      onPress={() => navigation.navigate('Camera')}
  >
  <Text style={styles.button_camera}>Go to Camera</Text>
  </TouchableOpacity>
  </View>
  
  </ScrollView>



        
  );
}

const styles = StyleSheet.create({
  gridView: {
    marginTop: 10,
    flex: 1,
  },
  itemContainer: {
    justifyContent: 'flex-end',
    borderRadius: 5,
    padding: 10,
    height: 150,
  },
  itemName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  itemCode: {
    fontWeight: '600',
    fontSize: 12,
    color: '#fff',
  },
  container: {
    paddingTop: 50,
  },
  tinyLogo: {
    width: 170,
    height: 130,
    borderRadius: 10
  },
  logo: {
    width: 66,
    height: 58,
  },
  md_photos: {

   alignSelf: 'flex-start'
    
  },
  close_circle: {

    marginBottom: 80,
    alignSelf: 'flex-end'

  },
  home_text: {

    color: '#CECECE',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 350,
    paddingBottom: 25
},
  button_camera: {

    fontSize: 13,
    color: "salmon",
    textAlign: "center"

},
});
export default LibraryScreen;
