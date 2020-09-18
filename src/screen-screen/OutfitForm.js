import React, {useState} from 'react';
import { TextInput, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

 
function OutfitForm({ navigation }) {

    const [value, onChangeText] = useState();
    const [value2, onChangeText2] = useState();

    

    return (

       <View style={styles.text_input_back}>
       <Text style={styles.title_outfit_form}>The best outfit of the day </Text>
       <View style={styles.hr}></View>

        <TextInput
        style={styles.text_input}
        onChangeText={text => onChangeText(text)}
        value={value}
        placeholder={'Enter your age'}
        />
           <RNPickerSelect
            onValueChange={(value) => console.log(value)}
            items={[
                { label: 'Football', value: 'football' },
                { label: 'Baseball', value: 'baseball' },
                { label: 'Hockey', value: 'hockey' },
            ]}
            style={pickerSelectStyles}     
            />

          <RNPickerSelect
            onValueChange={(value) => console.log(value)}
            items={[
                { label: 'Football', value: 'football' },
                { label: 'Baseball', value: 'baseball' },
                { label: 'Hockey', value: 'hockey' },
            ]}
            style={pickerSelectStyles}
            />

        <TextInput
        style={styles.text_input}
        onChangeText={text => onChangeText2(text)}
        value={value2}
        placeholder={'Enter your age'}
        />

        <View style={styles.done_button}>
            <TouchableOpacity 
            onPress={() => navigation.navigate('Image Importing')}>
            <Text style={styles.done_button}>Done</Text>
            </TouchableOpacity>
            </View>
        </View> 
    );

}

const styles = StyleSheet.create({

    text_input: {

        borderColor: 'salmon',
        borderWidth: 2,
        height: 40,
        margin: 20,
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'gray',
        
    },

    text_input_back: {

        paddingTop: 100

    },

    picker_select: {

        textAlign: 'center',
    },

    title_outfit_form: {

       fontSize: 25,
       fontWeight: 'bold',
       textAlign: 'center',
   

    },

    hr: {

        borderBottomColor: 'black',
        borderBottomWidth: 3,
        borderRadius: 20,
        paddingTop: 10,
        width: 250,
        alignSelf: 'center',
        marginBottom: 20
      
      },
      done_button: {

        paddingTop: 10,
        fontSize: 18,
        color: "salmon",
        textAlign: "center"

        

      }

});

const pickerSelectStyles = StyleSheet.create({

    inputIOS: {
        borderColor: 'salmon',
        borderWidth: 2,
        height: 40,
        width: 225,
        marginLeft: 20,
        marginTop: 10,
        marginBottom: 10,
        alignSelf: 'flex-start',
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'gray'
      },  
      
      
    })



export default OutfitForm;

