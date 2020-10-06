import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, ImageBackground} from 'react-native';
import Ionicons from '../../node_modules/@expo/vector-icons/Ionicons.js';

function InstructionsScreen({ navigation }) {




  return (


<ImageBackground source={require('../assets/LandingScreenO.png')} style={styles.image} fadeDuration={10000}>

<ScrollView
scrollEnabled={false}>

    <View>
        <View style={styles.flex}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")} style={styles.iconsleft}>
      <Ionicons name="md-skip-forward" size={70} color="black" />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Home")} style={styles.iconsright}>
      <Ionicons name="ios-arrow-dropright-circle" size={70} color="black" />
      </TouchableOpacity>
        </View>
    </View>

</ScrollView>
</ImageBackground>




  );
}
const styles = StyleSheet.create({


  image: {
    flex: 1,  
  },
 

  iconsright: {

    
    marginTop: 800,
    marginRight: 10,
    marginLeft: 285
    

  },

  iconsleft: {

   
    marginLeft: 10,
    marginTop: 800,
   

  },

  flex: {

    
    flexDirection: 'row'

  
   
    
  }
 

})




export default InstructionsScreen;
