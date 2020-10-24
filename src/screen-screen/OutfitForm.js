import React, {useState} from 'react';
import { StyleSheet, View, Text, TouchableOpacity, TextInput, Alert, ScrollView, Keyboard, TouchableWithoutFeedback } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';




function OutfitForm({ navigation }) {

    const [value] = useState();

    const [value2] = useState();

    const [ ageInput, setAgeInput ] = useState('');

    const [ ageInput2, setAgeInput2 ] = useState('');

    const [ pickerInput, setPickerInput] = useState('');

    const [ pickerInput2, setPickerInput2] = useState('');

    const DismissKeyboard = ({ children }) => (
        <TouchableWithoutFeedback 
            onPress={() => Keyboard.dismiss()}> {children}
        </TouchableWithoutFeedback>
        );


    const checkInput = () => {

        if(!ageInput.trim()) {

            Alert.alert('Denied','Please enter your age.');
            return;

        } else if(!pickerInput.trim()) {

            Alert.alert('Denied','Please enter what are you going to do today.')

        } else if(!pickerInput2.trim()) {

            Alert.alert('Denied','Please enter the weather.')
            return;

        }  else if(!ageInput2.trim()){

            Alert.alert('Denied','Please enter your name.')
            return;

        } else {
            navigation.navigate('Image Importing')
        }

    }

    // const placeholder = {

    // label: 'What are you going to do today?',
    // value: null

    // }
    

    return (

        

    <ScrollView scrollEnabled={false}>
    
       <View style={styles.text_input_back}>
       <Text style={styles.title_outfit_form}>The best outfit of the day </Text>
       <View style={styles.hr}></View>


    
        <TextInput
        style={styles.text_input}
        onChangeText={ (value) => setAgeInput(value )}
        value={value}
        placeholder={'Enter your age'}
        />
    

           <RNPickerSelect
            onValueChange={(value) => setPickerInput(value)}
            items={[
                { label: 'Football', value: 'football' },
                { label: 'Baseball', value: 'baseball' },
                { label: 'Hockey', value: 'hockey' },
            ]}
            placeholder={{

            label: 'What are you going to do today?',
            value: null

            }}
            style={pickerSelectStyles}         
            />


          <RNPickerSelect
            onValueChange={(value) => setPickerInput2(value)}
            items={[
                { label: 'Football', value: 'football' },
                { label: 'Baseball', value: 'baseball' },
                { label: 'Hockey', value: 'hockey' },
            ]}
            style={pickerSelectStyles}
            placeholder={{

            label: 'What is the weather today?',
            value: null

            }}
            />

        <TextInput
        style={styles.text_input}
        onChangeText={(value) => setAgeInput2(value )}
        value={value2}
        placeholder={'Enter your name'}
        />


        <View style={styles.done_button}>
            <TouchableOpacity 
                onPress={checkInput}>
                    <Text style={styles.done_button}>Done</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                onPress={() => {navigation.navigate('Image Importing')}}>
                    <Text style={styles.done_button}>Skip for develop</Text>
            </TouchableOpacity>

        </View>
           
    </View> 

        </ScrollView>
       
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
        width: 260,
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

