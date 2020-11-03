import React, {useEffect, useState} from 'react';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView, Image, FlatList, List } from 'react-native';


function LibraryScreen({ navigation }) {

  // const [title, setTitle] = useState([]);


  // useEffect(() => {
    
  //   fetch('https://raw.githubusercontent.com/openfootball/football.json/master/2020/br.1.clubs.json')
  //     .then((response) => response.json())
  //     .then((json) => setTitle(json.clubs))
  //     .catch((error) => console.error(error))

  // }, [])


  return (
   
  <ScrollView>

  {/* <Text>{title.name}</Text> */}

  {/* <FlatList 
    data={title}
    keyExtractor={({ id }, index) => id}
    renderItem={({item}) => (
      <View style={styles.card}><Text style={styles.card_content}>{item.name}, {item.code}, {item.country}</Text></View>
    )}
  /> */}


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
    marginTop: 420,
    paddingBottom: 25
},
  button_camera: {

    fontSize: 13,
    color: "salmon",
    textAlign: "center"

},
card: {
  backgroundColor: '#fff',
  shadowOffset: { width: 1, height: 1 },
  shadowColor: '#333',
  shadowOpacity: 0.3,
  shadowRadius: 1,
  marginHorizontal: 4,
  marginVertical: 6,  
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'flex-start',
  borderRadius: 5

},

card_content: {

  fontSize: 14,
  marginHorizontal: 15,
  marginVertical: 10,
  fontWeight: '400'
  
},
});
export default LibraryScreen;
