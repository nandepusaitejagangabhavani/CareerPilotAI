import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCHHgYEvDz2Pj95q0bQxE4k79PYx8EBRNU",
    authDomain: "careerpilot-ai-fce3e.firebaseapp.com",
    projectId: "careerpilot-ai-fce3e",
    storageBucket: "careerpilot-ai-fce3e.firebasestorage.app",
    messagingSenderId: "913202333177",
    appId: "1:913202333177:web:3441ecf8596d0e93fca928"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);