import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';


function OutfitScreen({ navigation }) {

  

  return (

  
 
<ScrollView>  

    <View>
    <TouchableOpacity 
        onPress={() => navigation.navigate('Outfit Form')}
    >
    <Text style={styles.ButtonCamera}>Start</Text>
    </TouchableOpacity>
    </View>
    
</ScrollView>




  );
}
const styles = StyleSheet.create({

    ButtonCamera: {

        fontSize: 24,
        color: "salmon",
        textAlign: "center",
        marginTop: 350

    },
 

})




export default OutfitScreen;
