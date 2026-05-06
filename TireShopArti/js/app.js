document.addEventListener("DOMContentLoaded", function () {
    fetch("data/products.json")
        .then(response => response.json())
        .then(data => displayProducts(data));
});

function displayProducts(products) {
    let container = document.getElementById("products");
    container.innerHTML = "";
    products.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>Çmimi: ${product.price}€</p>
                <button>Bli Tani</button>
            </div>
        `;
    });
}

function filterProducts() {
    let search = document.getElementById("search").value.toLowerCase();
    fetch("data/products.json")
        .then(response => response.json())
        .then(products => {
            let filtered = products.filter(p => p.name.toLowerCase().includes(search));
            displayProducts(filtered);
        });
}
