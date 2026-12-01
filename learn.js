console.log( "test ok")
let cartTotal = 12000000;
let hasDiscountCoupon = true;
if (cartTotal >= 1000000) {
    console.log("تبریک شما هزینه ارسال رایگان گرفتید");
} else if (cartTotal >= 500000 && hasDiscountCoupon=== true) {
    console.log(" شما 10 درصد تخفیف دارید");
} else { 
    console.log(" مبلغ خرید کافی نیست");
}
let products =[
    { name: "لپ‌تاپ ایسوس", price: 45000000, inStock: true },
    { name: "هدفون بی‌سیم", price: 2500000, inStock: false },
    { name: "ساعت هوشمند", price: 6000000, inStock: true },
    { name: "گوشی سامسونگ", price: 13999, inStock: true}
];


let listElement = document.getElementById("product-list");
listElement.innerHTML = "";
for (let i = 0; i < products.length; i++) {
    let statusText



   listElement.innerHTML += `
   <li class="product-card">
   <h3>${products[i].name}</h3>
   <p>${products[i].price} تومان</p>
   </li>
   `;
}