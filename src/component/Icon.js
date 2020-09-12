import * as React from 'react';
import { Image } from 'react-native';

function IconLogo() {

return (
    <Image
    style={{ width: 50, height: 50 }}
    source={require('../assets/clipboard.png')}
  />
    );
}


export default IconLogo;