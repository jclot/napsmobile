import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, StatusBar, SafeAreaView} from 'react-native';


function HomeScreen({ navigation }) {

  

  return (

  
 
<ScrollView>  

    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={styles.HomeText}>To start viewing your edited photos here, start by taking a picture of yourself and editing it in library.</Text>
    </View>
    <View>
    <TouchableOpacity 
        onPress={() => navigation.navigate('Camera')}
    >
    <Text style={styles.ButtonCamera}>Go to Camera</Text>
    </TouchableOpacity>
    </View>
    
</ScrollView>




  );
}
const styles = StyleSheet.create({

    HomeText: {

        color: '#CECECE',
        fontSize: 13,
        textAlign: 'center',
        marginTop: 350,
        paddingBottom: 25,
        marginLeft: 10,
        marginRight: 10,
    },
    ButtonCamera: {

        fontSize: 13,
        color: "salmon",
        textAlign: "center"

    },
 

})




export default HomeScreen;
