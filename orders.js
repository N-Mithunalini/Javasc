const createOrder = (item, quantity = 1, status = "Pending") => {
  return `Order: ${quantity}x ${item} - Status: ${status}`;
};


console.log(createOrder("Book", 3, "Shipped")); 

console.log(createOrder("Mouse", 5)); 

console.log(createOrder("Monitor")); 

