import * as firebase from 'firebase';

const firebaseConfig = {
    apiKey: "AIzaSyB6yhQHuMNgLy7Ep31U3PNp6rYGg02p8H0",
    authDomain: "napsphomobile.firebaseapp.com",
    databaseURL: "https://napsphomobile.firebaseio.com",
    projectId: "napsphomobile",
    storageBucket: "napsphomobile.appspot.com",
    messagingSenderId: "83078387653",
    appId: "1:83078387653:web:cc1794c315fff26719ddac",
    measurementId: "G-Z1RSLRGWVQ"
};

firebase.initializeApp(firebaseConfig);



export default firebase;