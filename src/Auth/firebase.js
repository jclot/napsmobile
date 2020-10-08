import * as firebase from 'firebase';

const firebaseConfig = {
    apiKey: "AIzaSyB01y4X-39GAHhpDMP2UxBy9Mrfiwztg60",
    authDomain: "napspho-166a0.firebaseapp.com",
    databaseURL: "https://napspho-166a0.firebaseio.com",
    projectId: "napspho-166a0",
    storageBucket: "napspho-166a0.appspot.com",
    messagingSenderId: "326150250559",
    appId: "1:326150250559:web:54335a0b574a039c73188a",
    measurementId: "G-17LCLSCEEC"
};

firebase.initializeApp(firebaseConfig);

export default firebase;