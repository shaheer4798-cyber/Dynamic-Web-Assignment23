// Import the functions you need from the SDKs you need
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, deleteUser } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, getDocs, collection, serverTimestamp, setDoc, deleteDoc  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { db, auth } from "../../firbaseConfigs/firebaseConfigurations.js"
// Initialize Firebase

console.log("Data base imported", db)
console.log("Authentication imported", auth)
// const usersCollection = collection(db, "users");

let userData = null

const maindiv = document.getElementById('mainContainer')
const form = document.getElementById("Form");
const nameInpt = document.getElementsByClassName("Name")[0];
const emailInpt = document.getElementsByClassName("email")[0];
const passwordInpt = document.getElementsByClassName("password")[0];
const phoneInpt = document.getElementsByClassName("phone")[0];
const signUpBtn = document.getElementById('signUpBtn')
const GoogleBtn = document.getElementById("googleBtn");


console.log("name input", nameInpt)

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (nameInpt.value == "" || emailInpt.value == "" || passwordInpt.value == "" || phoneInpt.value == "") {
    alert("Please fill the forms.");
    return;
  }
  else{
      let nameVal = nameInpt.value
      let emailVal = emailInpt.value
      let passwordVal = passwordInpt.value
      let phoneVal = phoneInpt.value
      
      signUpBtn.innerText = "Signing..."
      const signUpFunc = async () => {
    try {
        const user = await createUserWithEmailAndPassword(auth, emailVal, passwordVal)
        userData = user.user
        signUpBtn.innerText = "Sign Up"
        alert("Account Created Successfully");
        
        const obj = {
            name: nameVal,
            email: emailVal,
            password: passwordVal,
            phone: phoneVal,
            uid: user.user.uid,
            Role: "Admin",
            createdAt: serverTimestamp()
        }
        
        nameInpt.value = "";
        emailInpt.value = "";
        passwordInpt.value = "";
        phoneInpt.value = "";
        
        try{
            getUser();
            await setDoc(doc(db, "users", obj.uid), obj)
            localStorage.setItem("User", JSON.stringify(obj))
            console.log("User Added Successfully");
            window.location.href = "../../dashboard/index.html"
        }
        
        catch (error) {
        signUpBtn.innerText = "Sign Up"
        localStorage.removeItem("User")
        alert("Error found during adding data.")
        console.log("Error found during adding user.", error);
        return;
    }
}
catch (error) {
    signUpBtn.innerText = "Sign Up"
    console.log("Sign Up Error", error);
    alert("Error! Sign up failed")
    return;
  }}

  signUpFunc()
}})


GoogleBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    try {
        const provider = new GoogleAuthProvider();
        const signing = await signInWithPopup(auth, provider)
        console.log("Sign in successfuly", signing.user)
        alert("Login Successfull.")

        const obj = {
            name: signing.user.displayName,
            email: signing.user.email,
            uid: signing.user.uid,
            Role: "Admin",
        }
        localStorage.setItem("User", JSON.stringify(obj))
        window.location.href = "./phoneNumberPage/index.html"

    } catch (error) {
        console.log("Sign Up Error", error);
        alert("Error! Sign up failed")
        return;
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
        window.location.href = ".../../index.html"
    }
}     
getUser();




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
    
