// Import the functions you need from the SDKs you need
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, collection, serverTimestamp, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { db, auth } from "../firbaseConfigs/firebaseConfigurations.js"

// const usersCollection = collection(db, "users");

// let user = null

const maindiv = document.getElementById('mainContainer')
const form = document.getElementById("Form");
const emailInpt = document.getElementsByClassName("email")[0];
const passwordInpt = document.getElementsByClassName("password")[0];
const signInBtn = document.getElementById('signinBtn')
const GoogleBtn = document.getElementById("googleBtn");

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (emailInpt.value != "" || passwordInpt.value != "") {
        try {
            signInBtn.innerText = 'Signing...'
            const signing = await signInWithEmailAndPassword(auth, emailInpt.value, passwordInpt.value)
            alert("Sign in successfuly");
            signInBtn.innerText = 'Sign in'
            localStorage.setItem("User", JSON.stringify(signing.user))
            getUser();
        }
        catch (error) {
            console.log(error) 
            signInBtn.innerText = 'Sign in'
            alert("Sign in Failed.")
    }} 
    else {
        alert("Please fill the Form.")
        return;
    } 
})

GoogleBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    try {
        const provider = new GoogleAuthProvider();
        const signing = await signInWithPopup(auth, provider)
        console.log("Sign in successfuly", signing.user)
        alert("Login Successfull.")

        // localStorage.setItem("UserId", JSON.stringify(signing.user.uid))
        
        const obj = {
            name: signing.user.displayName,
            email: signing.user.email,
            // phone: signing.user.data().phoneNumber,
            uid: signing.user.uid,
            Role: "Admin",
            createdAt: serverTimestamp()
        }
        try {
            localStorage.setItem("User", JSON.stringify(obj))
            getUser();
            const setUserData = await setDoc(doc(db, "users", obj.uid), obj)
            console.log("Data Added.")

        } catch (error) {
            alert("Error found during adding data")
            console.log("Error found during adding data", error)
            return;
        }
    } catch (error) {
        console.log("Sign in Failed error found.", error)
        alert("Sign in Failed error found.")
        return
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
        window.location.href = "../index.html"
    }
}     
getUser();

// const redirectingFunc = () => {
//     maindiv.innerHTML = ""
//     const loading = document.createElement('p')
//     maindiv.appendChild('loading')
//     loading.innerText = "Please Wait We're Redirecting You..."
//     loading.style.textAlign = "center"
//     // loading.style.color = "grey"
// }



// const auth = getAuth();
// const getUsers = () => {
//   getDocs(usersCollection).then((result) => {
//     result.forEach((user) => {
//       const userData = user.data();
//       console.log(userData);
//     }
//     )})
//     .catch((err) => {
//       console.log("Error fetching users", err);
//     })
// }
// getUsers();
    
