// const firebaseConfig = {
//     apiKey: "AIzaSyBVUCAV7XBw1LyXvLIUVJ362yzhDHnJgms",
//     authDomain: "portfolio-14267.firebaseapp.com",
//     databaseURL: "https://portfolio-14267-default-rtdb.firebaseio.com",
//     projectId: "portfolio-14267",
//     storageBucket: "portfolio-14267.firebasestorage.app",
//     messagingSenderId: "525007162306",
//     appId: "1:525007162306:web:42af3e9c7c2b9bc864a45b",
//     measurementId: "G-70QP6BK6KN"
//   };


// firebase.initializeApp(firebaseConfig);

// var contactformDB = firebase.database().ref('contactform');

// document.getElementById('contact-form').addEventListener('submit', submitform);

// function submitform(e){
//     e.preventDefault();

//     var name = getElementVal('name');
//     var email = getElementVal('email');
//     var message = getElementVal('message');

//     savemessage(name,email, message);

// }

// const savemessage = (name, email, message) => {
//     var newcontactform = contactformDB.push();

//     newcontactform.set({
//         name : name,
//         email : email,
//         message : message,
//     })
// }

// const getElementVal = (id) => {
//     return document.getElementById(id).value;
// }


// Your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyBVUCAV7XBw1LyXvLIUVJ362yzhDHnJgms",
    authDomain: "portfolio-14267.firebaseapp.com",
    databaseURL: "https://portfolio-14267-default-rtdb.firebaseio.com",
    projectId: "portfolio-14267",
    storageBucket: "portfolio-14267.firebasestorage.app",
    messagingSenderId: "525007162306",
    appId: "1:525007162306:web:42af3e9c7c2b9bc864a45b",
    measurementId: "G-70QP6BK6KN"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference your database
var contactformDB = firebase.database().ref('contactform');

// Listen to form submit
document.getElementById('contact-form').addEventListener('submit', submitform);

function submitform(e) {
    e.preventDefault();

    var name = getElementVal('name');
    var email = getElementVal('email');
    var message = getElementVal('message');

    savemessage(name, email, message);

    // Show success popup after saving
    showSuccessPopup();

    // Reset form after submitting
    document.getElementById('contact-form').reset();
}

const savemessage = (name, email, message) => {
    var newcontactform = contactformDB.push();

    newcontactform.set({
        name: name,
        email: email,
        message: message,
    });
};

const getElementVal = (id) => {
    return document.getElementById(id).value;
};

// Success popup function
function showSuccessPopup() {
    const popup = document.getElementById('success-popup');
    const progressBar = document.getElementById('progress-bar');

    popup.style.left = '20px'; // Slide in

    // Reset and animate the progress bar
    progressBar.style.width = '0%';
    setTimeout(() => {
        progressBar.style.width = '100%';
    }, 10);

    // Slide out after 3 seconds
    setTimeout(() => {
        popup.style.left = '-300px';
    }, 3000);
}
