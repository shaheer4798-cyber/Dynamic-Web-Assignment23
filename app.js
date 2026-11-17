
import { getFirestore, collection, addDoc, getDocs, serverTimestamp  } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
import {  db  } from "../firebaseConfigurations.js";
console.log("DataBase is here",db)
const productcollRef = collection(db, "products")

const productform = document.getElementById("form")
const image = document.getElementById("imageInpt")
const title = document.getElementById("titleInpt")
const type = document.getElementById("typeInpt")
const price = document.getElementById("priceInpt")
const ratings = document.getElementById("ratingsInpt")
const description = document.getElementById("descriptionInpt")
const addBtn = document.getElementById("btn")

productform.addEventListener('submit', async (e) => {
    e.preventDefault();

    const text = "Rs. "
    const obj = {
        image: image.value,
        title: title.value,
        type: type.value,
        price: text + price.value,
        ratings: "⭐ " + ratings.value,
        description: description.value,
        createdAt: serverTimestamp()
    }
    try {
        const addingProduct = await addDoc(productcollRef, obj)
        alert("product Added Successfully")
    } 
    catch (error) {
        console.log(error)
    }
    })

