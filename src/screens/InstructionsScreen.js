import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, StatusBar, SafeAreaView} from 'react-native';


function InstructionsScreen({ navigation }) {


  return (


<ScrollView>  

    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={styles.home_text}>hsdjkahsjdhakjsld hasjkldhakjsdhkj</Text>
    </View>
    <View>
    <TouchableOpacity 
        onPress={() => navigation.navigate('Home ')}
    >
    <Text style={styles.button_camera}>Go to Camera</Text>
    </TouchableOpacity>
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




export default InstructionsScreen;
