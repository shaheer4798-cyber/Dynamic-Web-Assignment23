// Import the functions you need from the SDKs you need
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, deleteUser } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, getDocs, collection, serverTimestamp, setDoc, deleteDoc  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { db, auth } from "../../../firbaseConfigs/firebaseConfigurations.js"

let userData = JSON.parse(localStorage.getItem("User"))
console.log("User Data", userData)


const maindiv = document.getElementById('mainContainer')
const phoneInpt = document.getElementsByClassName("phone")[0];
const form = document.getElementById("Form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (phoneInpt.value == "") {
        alert("Please fill the forms.");
        return;
    }

    let phoneVal = phoneInpt.value
    let time = serverTimestamp()
    userData.createdAt = time
    userData.phone = phoneVal
    localStorage.setItem("User", JSON.stringify(userData))
    console.log("User Data Updated", userData)

    try {
        getUser();
        await setDoc(doc(db, "users", userData.uid), userData);
        window.location.href = "../../../index.html"         
        console.log("Data Added.")

    } catch (error) {
            localStorage.removeItem("User")
            alert("Error found during adding data.")
            console.log("Error found during adding user.", error);
        }
})


const getUser = () => {
    let user = localStorage.getItem("User")
    console.log(user)
    
    if (user != null) {
        maindiv.innerHTML = ""
        const loading = document.createElement('h5')
        maindiv.appendChild(loading)
        loading.innerText = "Please Wait While We Redirecting You..."
        loading.style.textAlign = "center"
        loading.style.color = 'grey'
        loading.style.margin = '0'
        // window.location.href = "../../dashboard/index.html"
    }
}     
// getUser();
