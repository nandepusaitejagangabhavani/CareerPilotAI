import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const userName = document.getElementById("userName");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, function(user) {
    if (user) {
        userName.textContent = "Welcome, " + (user.displayName || user.email);
   } else {
    window.location.href = "login.html";
}
});

logoutBtn.addEventListener("click", async function() {
    try {
        await signOut(auth);
        alert("Logged out successfully!");
        window.location.href = "login.html";
    } catch (error) {
        alert(error.message);
    }
});