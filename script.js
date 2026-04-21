console.log("JS Connected 🔥");

function addToCart() {
    alert("Added to cart 🛒");

    fetch('http://localhost:5000/api/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name: "Perfume", price: 499 })
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}

function buyNow() {
    alert("Order Placed ✅");

    fetch('http://localhost:5000/api/orders/place', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: "Customer",
            address: "India",
            product: "Perfume",
            price: 499
        })
    })
    .then(res => res.text())
    .then(data => console.log(data))
    .catch(err => console.log(err));
}