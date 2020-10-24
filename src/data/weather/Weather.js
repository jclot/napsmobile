
import React, {Component} from 'react';
import { StyleSheet, Text, View, Animated, TouchableOpacity } from 'react-native';


export default class App extends Component {

    state = {
      temperature: 0,
      humidity: 0,
      API_KEY: '506700de86507dfb9ece75f231cc6b34'
    };
  
  componentDidMount() {
    this.getWeather();
  }


  
   getWeather() {
        fetch(this.state.API_KEY).then(res => res.json)
        .then((data) => {
          console.log('data', data)
          this.setState({
            temperature: data.main.temp,
            humidity: data.main.humidity,
          });
      })
    }
    
      
  render(){
      return(

        //  Get the weather data of a local zone

          <View style={styles.weather}>
            <Text>Today's temperature is {this.state.temperature} Celcius</Text>
            <Text>{this.state.humidity > 100 && this.state.temperature > 20 ? 'Its nice outside, go for a run!' : 'Its too cold to run outside'}</Text>
          </View>

        )}}

    const styles = StyleSheet.create({


        weather: {

            margin: 100

        }

    })
    