import { getFirestore, collection, addDoc, getDocs, updateDoc, doc, serverTimestamp  } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {  db  } from "../firbaseConfigs/firebaseConfigurations.js"
import { ordersCollRef, userCartCollref } from "../firbaseConfigs/firebaseConfigurations.js";

export const productsCollRef = collection(db, "products")
// const rootDiv = document.getElementById("root")
const root3Div = document.getElementById("root3")
const SearchHeading = document.getElementById("SearchHeading")
const userCartCount = document.getElementById('cartCount')
const user = JSON.parse(localStorage.getItem("User"))

if (!user) {
    window.location.href = "./forms/index.html";
}

const getActualPrice = (price) => {
    return Number(price.toString().replace("Rs. ", "").trim())
}

let AllCartProducts = []
console.log("Cart Product : ", AllCartProducts)

const gettingCartProducts = async () => {
    const getCart = await getDocs(userCartCollref)

    AllCartProducts = []
    let totalquantity = 0

    getCart.forEach((rawProduct) => {
        const product = rawProduct.data()
        AllCartProducts.push({...product, id: rawProduct.id})
        totalquantity += product.quantity
    })
    if (userCartCount) {
        userCartCount.innerText = totalquantity
    }
    console.log("total quantity of products in cart.", totalquantity)
}
gettingCartProducts()


const searchBar = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")

let allProducts = []
const gettingProducts = await getDocs(productsCollRef)
gettingProducts.forEach((doc) => {
    const product = doc.data()
    allProducts.push(product)
})
searchBar.addEventListener('input', async () => {
    searchFunc()
})
searchBtn.addEventListener('input', async () => {
    searchFunc()
})

const searchFunc = () => {
    const filterProduct = allProducts.filter((product) => {
    return product.title.toLowerCase().includes(searchBar.value.toLowerCase())
    })

    if (filterProduct.length == 0) {
        root3Div.innerHTML = "No Result Found!"
        return
    }
    console.log("Search Product", filterProduct)
    root3Div.innerHTML = ""

    const categorySection = document.createElement('div')
    const categoryProducts = document.createElement('div')

    categorySection.className = "categorySection"
    // categoryHeading.className = "categoryHeading"
    categoryProducts.className = "categoryProducts"
    SearchHeading.innerText = "Search Products"
    categorySection.append(categoryProducts)
    root3Div.appendChild(categorySection)

    filterProduct.forEach((product) => {
                  
            const cardDiv = document.createElement('div')
            const image = document.createElement('img')
            const title = document.createElement('h3')
            const type = document.createElement('h6')
            const ratings = document.createElement('h5')
            const description = document.createElement('p')
            const priceAndBtnDiv = document.createElement('div') 
            const price = document.createElement('h5')
            const btn = document.createElement('button')
            const ratingsAndTypeDiv = document.createElement('div')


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

            image.src = product.image
            title.innerText = product.title
            type.innerText = product.type
            price.innerText = product.price
            ratings.innerText =  product.ratings
            description.innerText = product.description
            btn.innerText = "Add to cart"
            // btn.innerText = "Order Now"
            
            ratingsAndTypeDiv.append(type, ratings)
            cardDiv.append(image, ratingsAndTypeDiv, title, description, priceAndBtnDiv)
            priceAndBtnDiv.append(price, btn)
            categoryProducts.appendChild(cardDiv)
                        
            btn.addEventListener('click', async (e) => {
                e.preventDefault();
                if (!user) {
                    alert("Please Login before shoping.")
                 return;   
                }
                btn.innerText = "Adding to cart..."
                    const foundProduct = AllCartProducts.find((cartProduct) => {
                        return cartProduct.productId === product.productId;
                    })   
                    console.log("Found Product : ", foundProduct) 

                if(foundProduct){
                    console.log("Cart Document ID:", foundProduct.id);
                    await IncQuantityFunc(foundProduct.id, foundProduct.quantity,
                        foundProduct.unitPrice ?? foundProduct.price, foundProduct.orderDocId)
                    btn.innerText = "Add to cart"  
                    return
                }
                else{
                    try {
                        const cartProduct = {
                            title: product.title,
                            price: product.price,
                            unitPrice: getActualPrice(product.price),
                            image: product.image,
                            type: product.type,
                            desc: product.description,
                            productId: product.productId,
                            orderedAt: serverTimestamp(),
                            quantity: 1
                        }
                        const addOrder = await addDoc(ordersCollRef, cartProduct)
                        const addCart = await addDoc(userCartCollref, {
                            ...cartProduct,
                            orderDocId: addOrder.id
                        })
                        // const addHistory = await addDoc(userCartHistoryCollref, cartProduct)
                        alert("Product Added to your Cart.")
                        console.log("Product Added To cart.")
                        btn.innerText = "Add to cart"  
                    } 
                    catch (error) {
                        btn.innerText = "Add to cart"  
                        console.log(error)
                    }}
                gettingCartProducts()
            })
    })
}



const IncQuantityFunc = async (productId, quantity, price, orderDocId) => {

    const productQuantityRef = doc(userCartCollref, productId)
    const perProductPrice = getActualPrice(price)
    const newQuantity = quantity + 1
    const newPrice = (perProductPrice * newQuantity)

    try{
        await updateDoc(productQuantityRef, {
            quantity: newQuantity,
            price: newPrice
        })

        if (orderDocId) {
            const allOrdersRef = doc(ordersCollRef, orderDocId)

            await updateDoc(allOrdersRef, {
                quantity: newQuantity,
                price: newPrice
            })
        }
        alert("Quantity Updated")
        console.log("Quantity Updated")
        await gettingCartProducts()
        // updatingNumberOfCart()

    }
    catch(err) {
        console.log("Error found during updating data.", err)
    }
}


let isCartClicked = false
const cartBtn = document.getElementById('cartBtn')
if(cartBtn) {
    cartBtn.addEventListener('click', () => {
        isCartClicked = true
        localStorage.setItem("isCartClicked", JSON.stringify(isCartClicked))
    })
}

let isProfileClicked = false
const profileBtn = document.getElementById('profileBtn')
if(profileBtn) {
    profileBtn.addEventListener('click', () => {
        isProfileClicked = true
        localStorage.setItem("isProfileBtnClicked", JSON.stringify(isProfileClicked))
    })
}

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {

    nav.classList.toggle("show");

    if (nav.classList.contains("show")) {
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

});

// const bodyTag = document.getElementById('body')
// const themeBtn = document.getElementById('darkModeBtn')
// themeBtn.addEventListener('click', () => {
//     bodyTag.style.backgroundColor = 'black'
//     bodyTag.style.color = 'white'
// })

