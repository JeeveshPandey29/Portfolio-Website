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

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/jeeveshpandeyofficial@gmail.com';
const WHATSAPP_NUMBER = '919170102069';

// Listen to form submit
const contactFormEl = document.getElementById('contact-form');
if (contactFormEl) {
    contactFormEl.addEventListener('submit', submitform);
}

// Optional: send typed message straight via WhatsApp
const whatsappBtn = document.getElementById('whatsapp-send-btn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        var name = getElementVal('name').trim();
        var email = getElementVal('email').trim();
        var subject = getElementVal('subject').trim();
        var message = getElementVal('message').trim();

        var lines = [];
        if (name) lines.push(`Hi Jeevesh, I'm ${name}.`);
        else lines.push('Hi Jeevesh,');
        if (subject) lines.push(`Subject: ${subject}`);
        if (message) lines.push(message);
        if (email) lines.push(`Reply email: ${email}`);

        var url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });
}

function submitform(e) {
    e.preventDefault();

    // Spam honeypot check
    var honey = document.getElementById('contact-honey');
    if (honey && honey.value.trim() !== '') {
        return;
    }

    var name = getElementVal('name').trim();
    var email = getElementVal('email').trim();
    var subject = getElementVal('subject').trim();
    var message = getElementVal('message').trim();

    if (!name || !email || !message) {
        showNotification('Please fill in name, email, and message.', false);
        return;
    }

    var submitBtn = contactFormEl.querySelector('button[type="submit"]');
    var originalBtnNodes = submitBtn ? Array.from(submitBtn.childNodes).map((n) => n.cloneNode(true)) : null;
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
    }

    Promise.allSettled([
        sendEmailNotification(name, email, subject, message),
        savemessage(name, email, subject, message)
    ])
        .then((results) => {
            const emailOk = results[0].status === 'fulfilled';
            const dbOk = results[1].status === 'fulfilled';

            if (emailOk || dbOk) {
                showNotification(
                    emailOk ? 'Message sent to Jeevesh!' : 'Message received!',
                    true
                );
                contactFormEl.reset();
            } else {
                showNotification('Failed to send. Please email or use WhatsApp.', false);
            }
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                if (originalBtnNodes) submitBtn.replaceChildren(...originalBtnNodes);
                else submitBtn.textContent = 'Send Message';
            }
        });
}

const sendEmailNotification = (name, email, subject, message) => {
    return fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            _replyto: email,
            _subject: subject ? `[Portfolio] ${subject}` : `Portfolio Inquiry from ${name}`,
            message: message,
            _template: 'table'
        })
    }).then((res) => {
        if (!res.ok) throw new Error('Email service error');
        return res.json();
    });
};

const savemessage = (name, email, subject, message) => {
    var newcontactform = contactformDB.push();

    return newcontactform.set({
        name: name,
        email: email,
        subject: subject || '',
        message: message,
        createdAt: new Date().toISOString()
    });
};

const getElementVal = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : '';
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
