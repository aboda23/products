const searchParam = new URLSearchParams(window.location.search);
const productId = searchParam.get("id");


console.log(productId);

async function getSingleProduct() {
    const request = await fetch(`https://dummyjson.com/products/${productId}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authentication: "Bearer Admin",
        },
    }); // GET Method is Default
    const response = await request.json();
    document.body.textContent = response.title;
    console.log(response);
}
getSingleProduct();
