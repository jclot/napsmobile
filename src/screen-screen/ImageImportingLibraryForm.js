import * as React from 'react';
import { Button, Image, View, Platform, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Permissions from 'expo-permissions';

export default class ImageImporting extends React.Component {
  state = {
    image: null,
  };

  componentDidMount() {
    this.getPermissionAsync();
  }

  getPermissionAsync = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await Permissions.askAsync(Permissions.CAMERA_ROLL);
      if (status !== 'granted') {
        alert('Sorry, we need camera roll permissions to make this work!');
      }
    }
  };

  _pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      if (!result.cancelled) {
        this.setState({ image: result.uri });
      }

      console.log(result);
    } catch (E) {
      console.log(E);
    }
  };

  render() {
    const { image } = this.state;

    const { navigation } = this.props;

    return (
      <ScrollView>
  
    <View style={{  alignSelf: 'center', marginTop: 60, flex: 1, flexDirection: 'row', alignItems: 'center', }}>
       
      {/* import the image from library button */}

        <Button 
        title="Pick an image" 
        color='salmon'
        onPress={this._pickImage} />
        
        
        <View style={{paddingLeft: 200}}></View>

      {/* done button and redirect to outfit day screen */}

        <Button 
        title="Done"
        color='salmon'
        onPress={() => {navigation.navigate('Outfit Day')}}
        />

    </View>

      <View style={{alignSelf: 'center'}}>
        {image && <Image source={{ uri: image }} style={{ width: 300, height: 300, alignSelf: 'center', borderRadius: 10, marginTop: 150 }} />}
      </View>

      </ScrollView>
    );
  }

 
}

const styles = StyleSheet.create({

    done_button: {

        fontSize: 18,
        color: "salmon",
        textAlign: "center",
        
        
        
    },

    done_button_back: {

    
        
    }

})