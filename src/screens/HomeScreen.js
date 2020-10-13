import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import SwipeUpDown from 'react-native-swipe-up-down';


function HomeScreen({ navigation }) {

  return (


<ScrollView>  

    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={styles.home_text}>To start viewing your edited photos here, start by taking a picture of yourself and editing it in library.</Text>
    </View>
    <View>
    <TouchableOpacity  onPress={() => navigation.navigate('Camera')}>
    <Text style={styles.button_camera}>Go to Camera</Text>
    </TouchableOpacity>
    </View>
    <View>
    
    </View>
</ScrollView>





  );
}
const styles = StyleSheet.create({

    home_text: {

        color: '#CECECE',
        fontSize: 13,
        textAlign: 'center',
        marginTop: 350,
        paddingBottom: 25,
        marginLeft: 10,
        marginRight: 10,
    },
    button_camera: {

        fontSize: 13,
        color: "salmon",
        textAlign: "center"

    },
 

})




export default HomeScreen;
