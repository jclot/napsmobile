import React, {useState} from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';

function OutfitForm() {

    const [value, onChangeText] = useState();

    

    return (

       <View style={styles.text_input_back}>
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
        color: 'gray'
        

    },

    text_input_back: {

        paddingTop: 50

    },

    picker_select: {

        textAlign: 'center',
    }

});

const pickerSelectStyles = StyleSheet.create({

    inputIOS: {
        borderColor: 'salmon',
        borderWidth: 2,
        height: 40,
        width: 225,
        margin: 20,
        alignSelf: 'flex-start',
        fontSize: 16,
        borderRadius: 10,
        textAlign: 'center',
        color: 'gray'
      },
    

})



export default OutfitForm;