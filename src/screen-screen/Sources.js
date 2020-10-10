import React from 'react';

import { WebView } from 'react-native-webview';

function Sources() {

    return (

        <WebView 
        source={{ uri: 'https://246637856756.netlify.app/#/' }} 
        startInLoadingState={true}
        sharedCookiesEnabled={true}
        />

    );

}



export default Sources;