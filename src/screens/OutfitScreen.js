import * as React from 'react';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';


function OutfitScreen({ navigation }) {

  

 

  return (

  
 
    <ScrollView>  
    
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.HomeText}>To start the "best outfit of the day" start by pressing the button below and fill out all the info</Text>
        </View>
        <View>
        <TouchableOpacity 
            onPress={() => navigation.navigate('Outfit Form')}
        >
        <Text style={styles.ButtonCamera}>Go to Outfit Form</Text>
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
            paddingBottom: 25
        },
        ButtonCamera: {
    
            fontSize: 13,
            color: "salmon",
            textAlign: "center"
    
        },
     
    
    })




export default OutfitScreen;
