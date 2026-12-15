const SearchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")

SearchInput.addEventListener('click', () => {
    window.location.href = "../search_Products/index.html"
})

searchBtn.addEventListener('click', () => {
    window.location.href = "../search_Products/index.html"
})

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