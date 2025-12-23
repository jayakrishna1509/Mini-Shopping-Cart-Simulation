var cart = [];                                      
const TAX_RATE = 0.1;                               
var shopName = "Mini Shopping Cart Simulation";     
let isOpen = true;                                  

const customer = {
    name: "John",
    member: true,
    city: "Hyderabad"
};

console.log("Welcome to", shopName);
console.log("Store Open Status:", isOpen);
console.log("Customer Details:", customer);

function addItem(name, price) {
    let item = {
        name: name,        
        price: price      
    };
    cart.push(item);
    console.log(`Item Added: ${name} - ₹${price}`);
}

addItem("Laptop", 50000);
addItem("Mouse", 1000);

let subtotal = cart[0].price + cart[1].price;  
subtotal += 0;                                 

let tax = subtotal * TAX_RATE;

let discount = subtotal > 30000 ? 2000 : 0;

let total = subtotal + tax - discount;
let freeDelivery = total > 2000 && true;

console.log("Shopping Cart Details");
console.log("Cart:", cart);
console.log("Subtotal:", subtotal);
console.log("Tax:", tax);
console.log("Discount:", discount);
console.log("Total Amount:", total);
console.log("Free Delivery:", freeDelivery);

console.log("Processing your order...");

setTimeout(() => {
    console.log("Thanks for Shopping! Your Order is Confirmed.");
}, 2000);
