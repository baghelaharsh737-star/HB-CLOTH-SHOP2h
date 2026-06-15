/* =========================
   HB Fashion Store JS
========================= */

const whatsappNumber = "916263680413";

let cart = [];
let wishlist = [];

/* =========================
   PRODUCTS ARRAY
   Edit only here
========================= */

const products = [

{
id:1,
name:"colour red saree",
price:799,
oldPrice:999,
category:"men",
image:"images/1.jpg"
},

{
id:2,
name:"colour blue saree",
price:899,
oldPrice:1199,
category:"men",
image:"images/2.jpg"
},

{
id:3,
name:"colour yellow saree",
price:1499,
oldPrice:1999,
category:"men",
image:"images/3.jpg"
},

{
id:4,
name:"colour black saree",
price:699,
oldPrice:999,
category:"men",
image:"images/4.jpg"
},

{
id:5,
name:"Women's Kurti",
price:999,
oldPrice:1399,
category:"women",
image:"images/5.jpg"
},

{
id:6,
name:"Designer Saree",
price:1999,
oldPrice:2599,
category:"women",
image:"images/6.jpg"
},

{
id:7,
name:"Stylish Top",
price:699,
oldPrice:999,
category:"women",
image:"images/7.jpg"
},

{
id:8,
name:"Fashion Dress",
price:1299,
oldPrice:1699,
category:"women",
image:"images/8.jpg"
},

{
id:9,
name:"Girls Frock",
price:799,
oldPrice:1099,
category:"girls",
image:"images/9.jpg"
},

{
id:10,
name:"Party Dress",
price:999,
oldPrice:1299,
category:"girls",
image:"images/10.jpg"
},

{
id:11,
name:"Girls Top",
price:599,
oldPrice:899,
category:"girls",
image:"images/11.jpg"
},

{
id:12,
name:"Girls Fashion Set",
price:1199,
oldPrice:1499,
category:"girls",
image:"images/12.jpg"
},

{
id:13,
name:"Kids T-Shirt",
price:499,
oldPrice:699,
category:"kids",
image:"images/13.jpg"
},

{
id:14,
name:"Kids Combo Set",
price:899,
oldPrice:1199,
category:"kids",
image:"images/14.jpg"
},

{
id:15,
name:"Kids Jeans",
price:699,
oldPrice:999,
category:"kids",
image:"images/15.jpg"
},

{
id:16,
name:"Kids Party Wear",
price:1199,
oldPrice:1499,
category:"kids",
image:"images/16.jpg"
},

{
id:17,
name:"Premium Hoodie",
price:1499,
oldPrice:1999,
category:"men",
image:"images/17.jpg"
},

{
id:18,
name:"Cargo Pant",
price:1199,
oldPrice:1499,
category:"men",
image:"images/18.jpg"
},

{
id:19,
name:"Women Jacket",
price:1799,
oldPrice:2299,
category:"women",
image:"images/19.jpg"
},

{
id:20,
name:"Ethnic Kurti",
price:1099,
oldPrice:1499,
category:"women",
image:"images/20.jpg"
},

{
id:21,
name:"Girls Jacket",
price:899,
oldPrice:1299,
category:"girls",
image:"images/21.jpg"
},

{
id:22,
name:"Girls Jeans",
price:699,
oldPrice:999,
category:"girls",
image:"images/22.jpg"
},

{
id:23,
name:"Kids Hoodie",
price:799,
oldPrice:1099,
category:"kids",
image:"images/23.jpg"
},

{
id:24,
name:"Kids Winter Set",
price:1299,
oldPrice:1699,
category:"kids",
image:"images/24.jpg"
},

{
id:25,
name:"Fashion Combo",
price:1999,
oldPrice:2599,
category:"men",
image:"images/25.jpg"
}

];

/* =========================
   DISPLAY PRODUCTS
========================= */

function displayProducts(data){

const container =
document.getElementById("productContainer");

container.innerHTML = "";

data.forEach(product=>{

let discount =
Math.round(
((product.oldPrice-product.price)
/product.oldPrice)*100
);

container.innerHTML += `

<div class="product-card">

<div class="product-image">
<img src="${product.image}">
</div>

<div class="product-info">

<div class="product-title">
${product.name}
</div>

<div class="rating">
★★★★★
</div>

<div class="price">
₹${product.price}
<span class="old-price">
₹${product.oldPrice}
</span>
</div>

<div class="discount">
${discount}% OFF
</div>

<div class="product-buttons">

<button class="cart-btn"
onclick="addToCart(${product.id})">
Add To Cart
</button>

<button class="buy-btn"
onclick="buyNow(${product.id})">
Buy Now
</button>

<button class="wishlist-btn"
onclick="addWishlist(${product.id})">
❤
</button>

</div>

</div>

</div>

`;

});

}

/* =========================
   FEATURED PRODUCTS
========================= */

function displayFeatured(){

const featured =
products.slice(0,4);

const box =
document.getElementById("featuredProducts");

box.innerHTML = "";

featured.forEach(product=>{

box.innerHTML += `

<div class="product-card">

<div class="product-image">
<img src="${product.image}">
</div>

<div class="product-info">

<div class="product-title">
${product.name}
</div>

<div class="price">
₹${product.price}
</div>

</div>

</div>

`;

});

}

/* =========================
   CART
========================= */

function addToCart(id){

cart.push(id);

document.getElementById("cartCount")
.innerText = cart.length;

alert("Added To Cart");

}

/* =========================
   WISHLIST
========================= */

function addWishlist(id){

wishlist.push(id);

alert("Added To Wishlist");

}

/* =========================
   BUY NOW
========================= */

function buyNow(id){

let product =
products.find(p=>p.id===id);

let customerName =
prompt("Enter Your Name");

if(!customerName) return;

let customerPhone =
prompt("Enter Phone Number");

if(!customerPhone) return;

let customerAddress =
prompt("Enter Address");

if(!customerAddress) return;

let message =

`Hello HB Fashion Store,

I want to order:

Product: ${product.name}
Price: ₹${product.price}

Customer Details:

Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}

Please contact me.`;

let url =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

}

/* =========================
   SEARCH
========================= */

document
.getElementById("searchInput")
.addEventListener("keyup",function(){

let value =
this.value.toLowerCase();

let filtered =
products.filter(product=>

product.name
.toLowerCase()
.includes(value)

);

displayProducts(filtered);

});

/* =========================
   CATEGORY FILTER
========================= */

document
.querySelectorAll(".category-card")
.forEach(card=>{

card.addEventListener("click",()=>{

let category =
card.dataset.category;

let filtered =
products.filter(product=>

product.category===category

);

displayProducts(filtered);

});

});

/* =========================
   SORTING
========================= */

document
.getElementById("sortProducts")
.addEventListener("change",function(){

let value = this.value;

let sorted = [...products];

if(value==="low-high"){

sorted.sort((a,b)=>
a.price-b.price);

}

if(value==="high-low"){

sorted.sort((a,b)=>
b.price-a.price);

}

if(value==="name"){

sorted.sort((a,b)=>
a.name.localeCompare(b.name));

}

displayProducts(sorted);

});

/* =========================
   VIEW ALL
========================= */

document
.getElementById("viewAllBtn")
.addEventListener("click",()=>{

document
.getElementById("products")
.scrollIntoView({
behavior:"smooth"
});

displayProducts(products);

});

/* =========================
   DARK MODE
========================= */

document
.getElementById("darkModeBtn")
.addEventListener("click",()=>{

document.body
.classList.toggle("dark");

});

/* =========================
   MOBILE MENU
========================= */

document
.getElementById("menuBtn")
.addEventListener("click",()=>{

document
.getElementById("navbar")
.classList.toggle("active");

});

/* =========================
   BACK TO TOP
========================= */

const topBtn =
document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

/* =========================
   INITIAL LOAD
========================= */

displayProducts(products);
displayFeatured();