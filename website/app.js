import { getFirestore, collection, addDoc, getDocs  } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
import {  db  } from "../firebaseConfigurations.js"
console.log("DataBase is here",db)
const productsCollRef = collection(db, "products")

const rootDiv = document.getElementById("root")

const getProductsFunc = async (params) => {
    console.log("Products Getting")

    try {
        const gettingProducts = await getDocs(productsCollRef)
        console.log("Products getted")
        gettingProducts.forEach((rawProduct) => {
            const product = rawProduct.data();
            console.log(product)

            const cardDiv = document.createElement('div')
            const image = document.createElement('img')
            const title = document.createElement('h3')
            const type = document.createElement('h5')
            const ratings = document.createElement('h6')
            const description = document.createElement('p')
            const priceAndBtnDiv = document.createElement('div') 
            const price = document.createElement('h5')
            const btn = document.createElement('button')
            const ratingsAndTypeDiv = document.createElement('div')

            // Classes
            cardDiv.className = "productCard"
            image.className = "cardImg"
            ratingsAndTypeDiv.className = "ratingsAndTypeDiv"
            title.className = "cardTitle"
            type.className = "cardType"
            price.className = "cardPrice"
            ratings.className = "cardRatings"
            description.className = "cardDescription"
            priceAndBtnDiv.className = "priceAndBtnDiv"
            btn.className = "cardBtn"

            // Data
            image.src = product.image
            title.innerText = product.title
            type.innerText = product.type
            price.innerText = "Rs. " + product.price
            ratings.innerText = "⭐ " + product.ratings
            description.innerText = product.description
            btn.innerText = "Order Now"


            // Firestore Data
            image.src = product.image
            title.innerText = product.title
            type.innerText = product.type
            price.innerText = product.price
            ratings.innerText = product.ratings
            description.innerText = product.description
            btn.innerText = "Order Now"

            
            // Type and ratings in one row
            ratingsAndTypeDiv.append(type, ratings)

            // Card structure
            cardDiv.append(image, ratingsAndTypeDiv, title, description, priceAndBtnDiv)
            priceAndBtnDiv.append(price, btn)
            rootDiv.appendChild(cardDiv)
            image.src = product.image
            image.className = "cardImg"
            title.innerText = product.title
            type.innerText = product.type
            price.innerText = product.price
            ratings.innerText = product.ratings
            description.innerText = product.description
            btn.innerText = "Order Now"

        });

    }
    catch (error) {
        console.log(error)
    }
}

getProductsFunc();