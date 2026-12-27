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
const contactFormEl = document.getElementById('contact-form');
if (contactFormEl) {
    contactFormEl.addEventListener('submit', submitform);
}

function submitform(e) {
    e.preventDefault();

    var name = getElementVal('name').trim();
    var email = getElementVal('email').trim();
    var message = getElementVal('message').trim();

    if (!name || !email || !message) {
        showNotification('Please fill in all fields.', false);
        return;
    }

    var submitBtn = contactFormEl.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }

    savemessage(name, email, message)
        .then(() => {
            showNotification('Message sent successfully!', true);
            contactFormEl.reset();
        })
        .catch(() => {
            showNotification('Failed to send message. Please email directly.', false);
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }
        });
}

const savemessage = (name, email, message) => {
    var newcontactform = contactformDB.push();

    return newcontactform.set({
        name: name,
        email: email,
        message: message,
        createdAt: new Date().toISOString()
    });
};

const getElementVal = (id) => {
    return document.getElementById(id).value;
};

// Notification popup function (success or error)
function showNotification(text, isSuccess) {
    const popup = document.getElementById('success-popup');
    const progressBar = document.getElementById('progress-bar');
    if (!popup || !progressBar) return;

    popup.firstChild.textContent = text + ' ';
    popup.style.backgroundColor = isSuccess ? '#16a34a' : '#dc2626';
    popup.style.left = '20px';

    // Reset and animate the progress bar
    progressBar.style.transition = 'none';
    progressBar.style.width = '100%';
    void progressBar.offsetWidth;
    progressBar.style.transition = 'width 3s linear';
    progressBar.style.width = '0%';

    // Slide out after 3 seconds
    setTimeout(() => {
        popup.style.left = '-360px';
    }, 3000);
}
