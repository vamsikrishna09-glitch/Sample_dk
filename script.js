const products = [

    {
        name:"Colgate Toothpaste",
        brand:"Colgate",
        price:120,
        image:"https://via.placeholder.com/150"
    },

    {
        name:"Sensodyne Rapid Relief",
        brand:"Sensodyne",
        price:240,
        image:"https://via.placeholder.com/150"
    },

    {
        name:"Oral B Toothbrush",
        brand:"Oral B",
        price:180,
        image:"https://via.placeholder.com/150"
    },

    {
        name:"Waldent Composite Kit",
        brand:"Waldent",
        price:950,
        image:"https://via.placeholder.com/150"
    },

    {
        name:"Woodpecker Scaler",
        brand:"Woodpecker",
        price:2999,
        image:"https://via.placeholder.com/150"
    }

];

function displayProducts(productList){

    const container=document.getElementById("productContainer");

    container.innerHTML="";

    productList.forEach(product=>{

        container.innerHTML+=`

            <div class="card">

                <img src="${product.image}">

                <h3>${product.name}</h3>

                <div class="brand">${product.brand}</div>

                <div class="price">₹${product.price}</div>

                <button class="buy-btn">
                    View Product
                </button>

            </div>

        `;

    });

}

displayProducts(products);

function searchProduct(){

    const keyword=document
    .getElementById("searchInput")
    .value
    .toLowerCase();

    const filteredProducts=products.filter(product=>

        product.name.toLowerCase().includes(keyword) ||

        product.brand.toLowerCase().includes(keyword)

    );

    displayProducts(filteredProducts);

}