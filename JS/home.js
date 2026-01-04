const productsURL = "http://localhost:3000/products"

fetch(productsURL)
.then(res => res.json())
.then(data)
    data.forEach((item) =>{
        const products = 
            <a href="product-detail.html?id=" class="group">
            <img src="https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-04-image-card-02.jpg" alt="Olive drab green insulated bottle with flared screw lid and flat top." class="aspect-square w-full rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8" />
            <h3 class="mt-4 text-sm text-gray-700">${item.name}</h3>
            <p class="mt-1 text-lg font-medium text-gray-900">${item.price}</p>
            </a>
    }
    )