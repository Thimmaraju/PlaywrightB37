// async function message(){

//     return "Hey Hi"
// }

// //console.log(message())

// message().then(words => console.log(words))


async function getUser() {
    console.log("User fetched");
    return { id: 1, name: "Raju" };
}

// Promise{ { id: 1, name: "Raju" } }

async function getOrders(userId) {
    console.log("Orders fetched");
    return ["Laptop", "Mobile"];
}

// Promise{ ["Laptop", "Mobile"] } 

async function makePayment(order) {
    console.log(`Payment completed for ${order}`);
    return "Order process completed";
}

//Promise{ "Order process completed" }

async function processOrder() {
    
        const user = await getUser();  //  { id: 1, name: "Raju" }
        const orders = await getOrders(user.id); // ["Laptop", "Mobile"]
        const message = await makePayment(orders[1]); // Order process completed

        console.log(message);
}

processOrder();

// Async will make a function to retuer Promise 

// await will wait for promise to resolve and get the resolved value 


