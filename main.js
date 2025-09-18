// asynchronous vs synchronous 
// console.log("1");
// console.log("2");
// console.log("3"); 
// ////////////
// console.log('4');


// console.log('1');


// setTimeout(()=>{
//     console.log('2');
    
// },4000)
// console.log('3');



// console.log('4');
//asynchronous example (promide , setTimOut,fetch,async/await)
//XMLHttpRequest (Ajax) 
//promise
// const makeorder = new Promise((resolve,reject)=>{
//     const isSuccess = false;
//     setTimeout (() =>{
//         console.log('order take 4s');
        
//         if(isSuccess){
//            resolve("order has been made  ") 
//         }else{            reject('rejected')
// }
    
//     },4000)
// })

//then and catch
// makeorder
// .then(value=>console.log(value))
// .then(()=>console.log("hello aboda")
// )
// .catch(error=>console.log(error))
//////////////////////////////////////////////////////////
// Async/Awaint
// async function makeorderAsunc(){
//     try{
//          const res = await makeorder;
//     console.log(res);
//     }catch(error){
// console.log(error);

//     }
   
    
// }
// makeorderAsunc( )
// console.log(first)
// fitsh 
//
// https://dummyjson.com/products
async function getallproducts() {
    const req = await fetch(`https://dummyjson.com/products?limit=60`,//get method is get low mab3tsh
        {
method:"GET",
headers:{
    "Content-Type": "application/json",
       //admin   
        Authentication: "Bearer Admin", 
}
    }) 
    const response = (await req.json()).products
    displayyproducts(response);
      console.log(response);
      
}
getallproducts()
/////////////////////اضيف المنتجات ع الكارد بعدد المنتجات
function displayyproducts(data){
let html =``
data.forEach(element => {
    html+=`   <div class="card">
            <div class="card-image">
                <img src="${element.thumbnail}" alt="">
            </div>
            <div class="card-image-content">
                <div class="card-image-content-top">
                                    <span class="category">${element.category}</span>
                                    <div class="card-image-content-top-rate">
<span>${new Array(Math.trunc(element.rating)).fill(0).map(( index)=> `<i class="fas fa-star"></i>`).join ("")}
                                    </div>

                </div>
                <a href="./single-product.html?id=${element.id}">${element.title}</a>
                <p>${element.description.split(" ").slice(0,10).join("   ")
}</p>
                <strong>${element.price}$</strong>
                <div class="card-content-tags">
                ${element.tags.map((tag)=>`                    <span>${tag}</span>
`).join("")}
                </div>
            </div>
        </div>`
});
document.querySelector(".container").innerHTML = html;
}
////////////////////////////
// استدعاء كل المنتجات في البداية
// async function getallproducts() {
//   const req = await fetch(`https://dummyjson.com/products?limit=60`);
//   const response = (await req.json()).products;
//   displayyproducts(response);
//   console.log(response);
// }
// getallproducts();

// استدعاء المنتجات حسب الكاتيجوري
async function getProductsByCategory(category) {
  let url;
  if (category === "all") {
    url = `https://dummyjson.com/products?limit=60`;
  } else {
    url = `https://dummyjson.com/products/category/${category}`;
  }

  const req = await fetch(url);
  const data = await req.json();

  const products = data.products || data; 
  displayyproducts(products);
}

  const select = document.getElementById("categorySelect");
  const span = document.getElementById("currentCategory");
select.addEventListener("change", function () {
    const category = this.value;
    span.textContent = `Category: ${category}`;
    getProductsByCategory(category);
  });

