<!DOCTYPE html>
<html lang="sq">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Panel</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <h2>Paneli i Administratorit</h2>
    <button onclick="logout()">Dil</button>

    <script>
        function logout() {
            alert("Dole nga llogaria!");
            window.location.href = "index.html";
        }
    </script>
    function checkAdmin() {
    let user = localStorage.getItem("loggedInUser");
    if (user !== "admin") {
        alert("Nuk keni akses si administrator!");
        window.location.href = "index.html";
    }
}

function addProduct() {
    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;

    if (!name || !price) {
        alert("Ju lutem plotësoni të gjitha fushat!");
        return;
    }

    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push({ name, price });
    localStorage.setItem("products", JSON.stringify(products));

    alert("Produkti u shtua me sukses!");
    displayAdminProducts();
}

function displayAdminProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("adminProducts");
    container.innerHTML = "";

    products.forEach((product, index) => {
        container.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Çmimi: ${product.price}€</p>
                <button onclick="deleteProduct(${index})">Fshi</button>
            </div>
        `;
    });
}

function deleteProduct(index) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayAdminProducts();
}

document.addEventListener("DOMContentLoaded", displayAdminProducts);

</body>
</html>
