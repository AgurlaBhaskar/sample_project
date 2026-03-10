const products = [

{
id:1,
name:"Wireless Headphones",
price:120,
image:"images/headphone.jpg"
},

{
id:2,
name:"Smart Watch",
price:200,
image:"images/watch.jpg"
},

{
id:3,
name:"Running Shoes",
price:80,
image:"images/shoes.jpg"
}

]

function displayProducts(){

const productList = document.getElementById("product-list")

if(!productList) return

products.forEach(p => {

productList.innerHTML += `
<div class="product-card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>$${p.price}</p>

<button onclick="addToCart(${p.id})">Add to Cart</button>

</div>
`

})

}

displayProducts()