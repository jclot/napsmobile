import React from 'react';

import { WebView } from 'react-native-webview';

function PrivacyPolicy() {

    return (

        <WebView
        source={{ uri: 'https://246637856756.netlify.app/#/' }}
        startInLoadingState={true}
        sharedCookiesEnabled={true}
        style={{marginBottom: 100, borderBottomLeftRadius: 50, borderBottomRightRadius: 50}}
        />

    );

}

export default PrivacyPolicy;
