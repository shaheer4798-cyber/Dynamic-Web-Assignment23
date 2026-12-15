import { db } from "../firbaseConfigs/firebaseConfigurations.js"
import { doc, setDoc, addDoc, getDocs, getDoc, query, limit, orderBy, deleteDoc, serverTimestamp, collection, updateDoc} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { productsCollRef } from "../Products_Page/app.js"
import { ordersCollRef, userCartCollref } from "../firbaseConfigs/firebaseConfigurations.js";

// console.log("cart Btn Clicked", isCartClicked)

const user = JSON.parse(localStorage.getItem("User"))
console.log("User data from local storage", user)

if (!user) {
    console.log("User not found in local storage")
    window.location.href = "../forms/index.html"
}

const userName = document.getElementById('username')
const sidebarLink1 = document.getElementById('sidebarLink1')
const sidebarLink2 = document.getElementById('sidebarLink2')
const sidebarLink3 = document.getElementById('sidebarLink3')
const sidebarLink4 = document.getElementById('sidebarLink4')
// const sidebarLink5 = document.getElementById('sidebarLink5')
const sidebarLink6 = document.getElementById('sidebarLink6')
const productsRoot = document.getElementById('root')
const productRoot2Div = document.getElementById('root2')
const totalProducts = document.getElementById('numOfProducts')
const totalCategories = document.getElementById('numOfCategories')
const totalOrders = document.getElementById('numOfOrders')
const totalRevenue = document.getElementById('totalRevenue')
const recentProductsRoot = document.getElementById('root3')
const CartProductsRoot = document.getElementById('root4')
const manageProductsBtn = document.getElementById('manageProductsBtn')
const viewCartBtn = document.getElementById('viewOrdersBtn')
const userSymbol = document.getElementById('userSymbol')
const infoUsername = document.getElementById('infoUsername')
const userRole = document.getElementById('userRole')
const profileSymbol = document.getElementById('profileSymbol')
const profileName = document.getElementById('profileName')
const profileRole = document.getElementById('profileRole')
const logOutBtn = document.getElementById('logOutBtn')
const sidebarlogOutBtn = document.getElementById('sidebarLogOutBtn')
const Q1 = document.getElementById('question1')
const Q2 = document.getElementById('question2')
const Q3 = document.getElementById('question3')
const A1 = document.getElementById('answer1')
const A2 = document.getElementById('answer2')
const A3 = document.getElementById('answer3')
const profileNameInpt = document.getElementById('name')
const profileEmailInpt = document.getElementById('email')
const profileRoleInpt = document.getElementById('role')
const profilePhoneInpt = document.getElementById('phone')
const profileJoinedInpt = document.getElementById('joined')
const userCartCount = document.getElementById('cartCount')
const productcollRef = collection(db, "products")
const sidebar = document.querySelector(".sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

console.log("Local Storage data", user)


const SearchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")

SearchInput.addEventListener('click', () => {
    window.location.href = "../search_Products/index.html"
})

searchBtn.addEventListener('click', () => {
    window.location.href = "../search_Products/index.html"
})

const getUserData = async () => {
    
    const userRef = doc(db, "users", user.uid)

    const userData = await getDoc(userRef)
    console.log("Firestore data", userData)

    if (userData.exists()) {
        const data = userData.data()
        console.log("Firestore data", data)
        const role = data.Role
        console.log(role)
        const Name = data.name.split(" ")
        const userInfoUserName = Name.slice(0, 2).join(" ")
        userSymbol.innerText = userInfoUserName.charAt(0)
        userName.innerText = Name[0]
        infoUsername.innerText = userInfoUserName
        userRole.innerText = role
        
        profileName.innerText = Name.join(" ")
        profileNameInpt.value = Name.join(" ")
        profileEmailInpt.value = data.email
        profileRoleInpt.value = data.Role
        profilePhoneInpt.value = data.phone
        profileJoinedInpt.value = data.createdAt.toDate().toDateString()
        profileSymbol.innerText = userInfoUserName.charAt(0)
        profileRole.innerText = role

    }
    else{ 
        console.log("document not found. ")
    }
}
getUserData()


const categories = ["Fruits", "Vegetables", "Bakery", "Essentials", "PantryStaples", "Snacks"]
const getAllProducts = await getDocs(productsCollRef)
const getAllOrders = await getDocs(ordersCollRef)
const allProducts = getAllProducts.size
const allOrders = getAllOrders.size
totalProducts.innerText = allProducts
totalCategories.innerText = categories.length
totalOrders.innerText = allOrders

// let Revenue = 0
// getAllOrders.forEach((doc) => {
//     const data = doc.data()
//     const cartPrice = data.price
//     const priceArray = cartPrice.split(" ")
//     const actualPrice = Number(priceArray[1])
//     Revenue += actualPrice
// })

const getActualPrice = (price) => {
    return Number(price.toString().replace("Rs. ", "").trim())
}

let Revenue = 0
getAllOrders.forEach((doc) => {
    const data = doc.data()
    Revenue += getActualPrice(data.price)
})

totalRevenue.innerText = "Rs. " + Revenue


const removeStyle = () => {
    const buttons = [
        sidebarLink1,
        sidebarLink2,
        sidebarLink3,
        sidebarLink4,
        // sidebarLink5,
        sidebarLink6
    ]

    buttons.forEach((button) => {
        button.style.backgroundColor = ""
        button.style.color = ""
        button.style.borderRadius = ""
        button.style.border = ""
    })
}

const applyStyle = (buttonId) => {

    const button = document.getElementById(buttonId)
    console.log(button)

    if (!button) {
        console.log("Button not found:", buttonId)
        return
    }

    button.style.backgroundColor = "#51ff00"
    button.style.color = "#004600"
    button.style.borderRadius = "15px"
    button.style.border = "1px solid #004600"
}

const updatingNumberOfCart = async () => {
    const getCart = await getDocs(userCartCollref)
    let totalquantity = 0
    getCart.forEach((doc) => {
        const product = doc.data()
        totalquantity += Number(product.quantity)
    })
    if (userCartCount) {
        userCartCount.innerText = totalquantity
    }
    console.log("total quantity of products in cart.", totalquantity)
}
updatingNumberOfCart()

const gettingCartProducts = async () => {
    try {
        CartProductsRoot.innerHTML = "Loading Cart..."
        const getCart = await getDocs(userCartCollref)
        if (getCart.size == 0){
            CartProductsRoot.innerHTML = "Your Cart is empty"
            return;
        }
        CartProductsRoot.innerHTML = ""
        getCart.forEach((rawProduct) => {
        const product = rawProduct.data();
        console.log("Cart Product.", product)
        const cardDiv = document.createElement('div')
        const image = document.createElement('img')
        const adminProductInfo = document.createElement('div')
        const titleQuantityDiv = document.createElement('div')
        const title = document.createElement('h3')
        const quantity = document.createElement('h6')
        const typePriceDiv = document.createElement('div')
        const type = document.createElement('h5')
        const price = document.createElement('h5')
        const BtnsDiv = document.createElement('div')
        const decQuantityBtn = document.createElement('button')
        const IncQuantityBtn = document.createElement('button')
        const cancelBtn = document.createElement('button')
        
        adminProductInfo.className = "adminProductInfo"
        cardDiv.className = "homeProductCard"
        image.className = "cardImg"
        titleQuantityDiv.className = "titleQuantityDiv"
        title.className = "cardTitle"
        quantity.className = "cardQuantity"
        typePriceDiv.className = "typePriceDiv"
        type.className = "cardType"
        price.className = "cardPrice"
        BtnsDiv.className = "btnsDiv"
        decQuantityBtn.className = "cardBtn decBtn"
        IncQuantityBtn.className = "cardBtn IncBtn"
        cancelBtn.className = "cardBtn deleteBtn"

        image.src = product.image
        title.innerText = product.title
        quantity.innerText = "(" + product.quantity + ")"
        type.innerText = product.type
        price.innerText = product.price
        decQuantityBtn.innerText = " -"
        IncQuantityBtn.innerText = "1 +"
        cancelBtn.innerText = "Cancel"
        typePriceDiv.append(type, price)
        titleQuantityDiv.append(title, quantity)
        adminProductInfo.append(titleQuantityDiv, typePriceDiv)
        BtnsDiv.append(decQuantityBtn,IncQuantityBtn, cancelBtn)
        cardDiv.append(image, adminProductInfo, BtnsDiv)
        CartProductsRoot.appendChild(cardDiv)

        decQuantityBtn.addEventListener('click', () => {
            decQuantityFunc(rawProduct.id,product.quantity,
                product.unitPrice ?? product.price, product.orderDocId)
        })
        IncQuantityBtn.addEventListener('click', () => {
            IncQuantityFunc(rawProduct.id, product.quantity,
                product.unitPrice ?? product.price, product.orderDocId)
        })

        cancelBtn.addEventListener('click', async () => {
            deleteCartItem(rawProduct.id, product.orderDocId);
        })

        })
    } 
    catch (error) {
        console.log(error)
        } 
}
gettingCartProducts()

const deleteCartItem = async (productId, orderDocId) => {
    try {
        CartProductsRoot.innerHTML = "Please Wait..."
        const productRef = doc(userCartCollref, productId)
        const allOrdersRef = doc(ordersCollRef, orderDocId)
        const deleteCart = await deleteDoc(productRef)
        const deleteOrder = await deleteDoc(allOrdersRef)
        console.log("Product Deleted");
        gettingCartProducts()
        updatingNumberOfCart()
    } 
    catch (error) {
        console.log("Product Not Delete.", error)
    } 
}

const decQuantityFunc = async (productId, quantity, price, orderDocId) => {

    try {
        if (quantity <= 1) {
            alert("Product Quantity is already lowest.")
            return
        }
        CartProductsRoot.innerHTML = "Please Wait..."
        const productQuantityRef = doc(userCartCollref, productId)
        const allOrdersRef = doc(ordersCollRef, orderDocId)
        const unitPrice = getActualPrice(price)
        const newQuantity = quantity - 1
        const newPrice = (unitPrice * newQuantity)

        await updateDoc(productQuantityRef, {
            quantity: newQuantity,
            price: newPrice
        })

        if (orderDocId) {
            await updateDoc(allOrdersRef, {
                quantity: newQuantity,
                price: newPrice
            })
        }
        console.log("Quantity Decreased")
        gettingCartProducts()
        updatingNumberOfCart()

    } catch (err) {
        console.log("Error found during updating data:", err)
    }
}

const IncQuantityFunc = async (productId, quantity, price, orderDocId) => {
    CartProductsRoot.innerHTML = "Please Wait..."
    const productQuantityRef = doc(userCartCollref, productId)
    const allOrdersRef = doc(ordersCollRef, orderDocId)
    const perProductPrice = getActualPrice(price)
    const newQuantity = quantity + 1
    const newPrice = (perProductPrice * newQuantity)

    try{
        await updateDoc(productQuantityRef, {
            quantity: newQuantity,
            price: newPrice
        })

        if (orderDocId) {
            await updateDoc(allOrdersRef, {
                quantity: newQuantity,
                price: newPrice
            })
        }
        console.log("Quantity Updated")
        gettingCartProducts()
        updatingNumberOfCart()

    }
    catch(err) {
        console.log("Error found during updating data.", err)
    }
}

const getRecentProducts = async () => {
    const recentProductsQuery = query(
        productsCollRef,
        orderBy("createdAt", "desc"),
        limit(6)
    )

    try {
        const gettingProducts = await getDocs(recentProductsQuery)
        recentProductsRoot.innerHTML = ""
        console.log("Products getted")
        gettingProducts.forEach((rawProduct) => {
            const product = rawProduct.data();
            console.log(product)
            const cardDiv = document.createElement('div')
            const image = document.createElement('img')
            const adminProductInfo = document.createElement('div')
            const title = document.createElement('h3')
            const typePriceDiv = document.createElement('div')
            const type = document.createElement('h5')
            const price = document.createElement('h5')
            const btn = document.createElement('button')

            adminProductInfo.className = "adminProductInfo"
            cardDiv.className = "homeProductCard"
            image.className = "cardImg"
            title.className = "cardTitle"
            typePriceDiv.className = "typePriceDiv"
            type.className = "cardType"
            price.className = "cardPrice"
            btn.className = "cardBtn"

            image.src = product.image
            title.innerText = product.title
            type.innerText = product.type
            price.innerText = product.price
            btn.innerText = "View Product"
            typePriceDiv.append(type, price)
            adminProductInfo.append(title, typePriceDiv)
            cardDiv.append(image, adminProductInfo, btn)
            recentProductsRoot.appendChild(cardDiv)

            btn.addEventListener('click', () => {
                window.location.href = "../Products_Page/index.html"
            })
        });

    }
    catch (error) {
        console.log(error)
    }
}

const getProductsFunc = async () => {
        console.log("Products Getting")
    
        try {
            const gettingProducts = await getDocs(productsCollRef)
            productsRoot.innerHTML = ""
            console.log("Products getted")
            gettingProducts.forEach((rawProduct) => {
                const product = rawProduct.data();
                console.log(product)
                const cardDiv = document.createElement('div')
                const image = document.createElement('img')
                const adminProductInfo = document.createElement('div')
                const title = document.createElement('h3')
                const typePriceDiv = document.createElement('div')
                const type = document.createElement('h5')
                const price = document.createElement('h5')
                const BtnsDiv = document.createElement('div')
                const btn = document.createElement('button')
                const btn2 = document.createElement('button')
    
                // Classes
                adminProductInfo.className = "adminProductInfo"
                cardDiv.className = "productCard"
                image.className = "cardImg"
                title.className = "cardTitle"
                typePriceDiv.className = "typePriceDiv"
                type.className = "cardType"
                price.className = "cardPrice"
                BtnsDiv.className = "btnsDiv"
                btn.className = "cardBtn"
                btn2.className = "cardBtn deleteBtn"
    
                image.src = product.image
                title.innerText = product.title
                type.innerText = product.type
                price.innerText = product.price
                btn.innerText = "View Product"
                btn2.innerText = "Delete"

                typePriceDiv.append(type, price)
                adminProductInfo.append(title, typePriceDiv)
                BtnsDiv.append(btn, btn2)
                cardDiv.append(image, adminProductInfo, BtnsDiv)
                productsRoot.appendChild(cardDiv)

                btn.addEventListener('click', () => {
                    window.location.href = "../Products_Page/index.html"
                })

                btn2.addEventListener('click', () => {
                    deleteProduct(rawProduct.id);
                })

            });
    
        }
        catch (error) {
            console.log(error)
        }
    }


    const getProductsByCategory = async () => {
    try {
        const allProductsSnapshot = await getDocs(productsCollRef)
        const allProducts = allProductsSnapshot.docs.map((doc) => {
            return {...doc.data(), id: doc.id}
        })
        productRoot2Div.innerHTML = ""

        categories.forEach((category) => {

            const filteredProducts = allProducts.filter((product) => {
                return product.type.trim().toLowerCase() === category.trim().toLowerCase()
            })

            if (filteredProducts.length === 0) {
                return
            }

            const categorySection = document.createElement('div')
            const categoryHeading = document.createElement('h2')
            const categoryProducts = document.createElement('div')

            categorySection.className = "categorySection"
            categoryHeading.className = "categoryHeading"
            categoryProducts.className = "categoryProducts"

            categoryHeading.innerText = category

            categorySection.append(categoryHeading, categoryProducts)
            productRoot2Div.appendChild(categorySection)


            filteredProducts.forEach((product) => {

                const cardDiv = document.createElement('div')
                const image = document.createElement('img')
                const adminProductInfo = document.createElement('div')
                const title = document.createElement('h3')
                const typePriceDiv = document.createElement('div')
                const type = document.createElement('h5')
                const price = document.createElement('h5')
                const BtnsDiv = document.createElement('div')
                const btn = document.createElement('button')
                const btn2 = document.createElement('button')

                adminProductInfo.className = "adminProductInfo"
                cardDiv.className = "productCard"
                image.className = "cardImg"
                title.className = "cardTitle"
                typePriceDiv.className = "typePriceDiv"
                type.className = "cardType"
                price.className = "cardPrice"
                BtnsDiv.className = "btnsDiv"
                btn.className = "cardBtn"
                btn2.className = "cardBtn deleteBtn"

                image.src = product.image
                title.innerText = product.title
                type.innerText = product.type
                price.innerText = product.price
                btn.innerText = "View Product"
                btn2.innerText = "Delete"

                typePriceDiv.append(type, price)
                adminProductInfo.append(title, typePriceDiv)
                BtnsDiv.append(btn, btn2)
                cardDiv.append(image, adminProductInfo, BtnsDiv)
                categoryProducts.appendChild(cardDiv)

                btn.addEventListener('click', () => {
                    window.location.href = "../Products_Page/index.html"
                })

                btn2.addEventListener('click', () => {
                    deleteProduct(product.id);
                })

            })

        })

    } catch (error) {
        console.log(error)
    }
}

const deleteProduct = async (productId) => {
    try {
        productsRoot.innerHTML = "Please Wait..."
        productRoot2Div.innerHTML = "Please Wait..."
        const productRef = doc(productsCollRef, productId)
        const deleting = await deleteDoc(productRef)
        console.log("Product Deleted");
        getProductsFunc()
        getProductsByCategory()
    } 
    catch (error) {
        console.log("Product Not Delete.", error)
    } 
}

const showSection = (sectionId, buttonId) => {

    document.querySelectorAll('.dashboardSection').forEach((section) => {
        section.style.display = "none"
    })

    removeStyle()
    const selectedSection = document.getElementById(sectionId)

    if (!selectedSection) {
        console.log("Section ID not found:", sectionId)
        return
    }

    selectedSection.style.display = "block"
    applyStyle(buttonId)
}

sidebarLink1.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("HomeSection", "sidebarLink1")
    getRecentProducts()
})

sidebarLink2.addEventListener('click', (e) => {
    e.preventDefault(); 
    showSection("profileSection", "sidebarLink2")
})

sidebarLink3.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("cartSection", "sidebarLink3")
})

sidebarLink4.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("productsSection", "sidebarLink4")
    getProductsFunc()
    getProductsByCategory()    
})

sidebarLink6.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("helpSection", "sidebarLink6")
})

showSection("HomeSection", "sidebarLink1")

const DashboardcartBtn = document.getElementById('cartBtnDashboard')
DashboardcartBtn.addEventListener('click', () => {
    showSection("cartSection", "sidebarLink3")
})

const cartClicked = localStorage.getItem("isCartClicked")

if (cartClicked) {
    localStorage.removeItem("isCartClicked")
    showSection("cartSection", "sidebarLink3")
}

const profileBtnClicked = localStorage.getItem("isProfileBtnClicked")

if (profileBtnClicked) {
    localStorage.removeItem("isProfileBtnClicked")
    showSection("profileSection", "sidebarLink2")
}

getRecentProducts()

let qClick = false
Q1.addEventListener('click', (e) => {
    e.preventDefault();
    if (qClick == false) {
        A1.style.display = "block"
        qClick = true
    }
    else{
        A1.style.display = "none"
        qClick = false
    }
})

let qClick2 = false
Q2.addEventListener('click', (e) => {
    e.preventDefault();
    if (qClick == false) {
        A2.style.display = "block"
        qClick = true
    }
    else{
        A2.style.display = "none"
        qClick = false
    }
})

let qClick3 = false
Q3.addEventListener('click', (e) => {
    e.preventDefault();
    if (qClick == false) {
        A3.style.display = "block"
        qClick = true
    }
    else{
        A3.style.display = "none"
        qClick = false
    }
})

const logOutFunc = () => {
    localStorage.removeItem("User")
    window.location.href = "../forms/index.html"
}

logOutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logOutFunc();
})

sidebarlogOutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logOutFunc();
})

manageProductsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("productsSection", "sidebarLink4")
})

viewCartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showSection("cartSection", "sidebarLink3")
})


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
        type: type.value.toLowerCase(),
        price: text + price.value,
        ratings: "⭐ " + ratings.value,
        description: description.value,
        createdAt: serverTimestamp(),
        productId: Date.now()
    }
    try {
        addBtn.innerText = "Adding Product..."
        addBtn.disabled = true
        const addingProduct = await addDoc(productcollRef, obj)
        addBtn.innerText = "Add Product"
        addBtn.disabled = false
        productform.reset()
        alert("product Added Successfully")
    } 
    catch (error) {
        console.log(error)
    }
    })
