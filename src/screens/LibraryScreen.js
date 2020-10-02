import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { FlatGrid } from 'react-native-super-grid';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js'




function LibraryScreen({ navigation }) {
  

// const [items, setItems] = React.useState([
//     { name: 'TURQUOISE', code: 'salmon' },
//     { name: 'EMERALD', code: 'salmon' },
//     { name: 'PETER RIVER', code: 'salmon' },
//     { name: 'AMETHYST', code: 'salmon' },
//     { name: 'WET ASPHALT', code: 'salmon' },
//     { name: 'GREEN SEA', code: 'salmon' },
//     { name: 'NEPHRITIS', code: 'salmon' },
//     { name: 'BELIZE HOLE', code: 'salmon' },
//     { name: 'WISTERIA', code: 'salmon' },
//     { name: 'MIDNIGHT BLUE', code: 'salmon' },
//     { name: 'SUN FLOWER', code: 'salmon' },
//     { name: 'CARROT', code: 'salmon' },
//     { name: 'ALIZARIN', code: 'salmon' },
//     { name: 'CONCRETE', code: 'salmon' },
//     { name: 'ORANGE', code: 'salmon' },
//     { name: 'PUMPKIN', code: 'salmon' },
//     { name: 'POMEGRANATE', code: 'salmon' },
//     { name: 'SILVER', code: 'salmon' },
    

//   ]);
  

  return (

  
  //   <FlatGrid
  //   itemDimension={150}
  //   data={items}
  //   style={styles.gridView}
  //   // staticDimension={300}
  //   // fixed
  //   spacing={10}
  //   renderItem={({ item }) => (
  //     <View style={[styles.itemContainer, { backgroundColor: item.code }]}>
  //     <TouchableOpacity style={styles.close_circle} >
  //     <Ionicons name="ios-close-circle" size={25} color="black" />
  //     </TouchableOpacity>
        
  //       {/* <Image
  //       style={styles.tinyLogo}
  //       source={{uri: global.photo.uri}}
  //     /> */}
  //     <TouchableOpacity style={styles.md_photos} onPress={() => navigation.navigate('Edit')}>
  //     <Ionicons name="md-photos" size={25} color="black" />
  //     </TouchableOpacity>
  //     </View>
  //   )}
  // />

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
