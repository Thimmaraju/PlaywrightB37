
// setTimeout(function (){
//   console.log("Madhu")  
// }, 4000 )

// setTimeout(function (){
//   console.log("Raju") 
// }, 2000 )

// setTimeout(function (){
//   console.log("Rajesh")  
// }, 1000 )



// executes the statements line by line sequesntially 

//setTimeout


//setTimeout(function , timeout)



// function printNameMadhu(){

//     console.log("Madhu")
// }

// function printNameDibbanna(){

//     console.log("Dibbanna")
// }

// function printNameLaxmikanth(){

//     console.log("Laxmikanth")
// }

function GreetMessage(callback) {

    console.log("Hey Hi Good Morning")

    callback()
}

//GreetMessage(printNameDibbanna)

// GreetMessage(function (){

//     console.log("Madhu")
// })

//function as argument to another function - callback function 


//anonimous function - function without name 

// setTimeout(function (){

//     console.log("Madhu")
// }, 5000)


// function Raju(callback)

// function Madhu(callback)

// Raju(Madhu(dibbanna))

//Callback hell


function getUser(callback) {
    setTimeout(() => {
        console.log("User fetched");
        callback({ id: 1, name: "Raju" });
    }, 1000);
}

function getOrders(userId, callback) {
    setTimeout(() => {
        console.log("Orders fetched");
        callback(["Laptop", "Mobile"]);
    }, 1000);
}

function makePayment(order, callback) {
    setTimeout(() => {
        console.log(`Payment completed for ${order}`);
        callback();
    }, 1000);
}

// Callback Hell
getUser((user) => {
    getOrders(user.id, (orders) => {
        makePayment(orders[0], () => {
            console.log("Order process completed");
        });
    });
})
//     //Promises

//     (user) => {
//         getOrders(user.id, (orders) => {
//             makePayment(orders[0], () => {
//                 console.log("Order process completed");
//             });
//         });
//     }


//     (orders) => {
//         makePayment(orders[0], () => {
//             console.log("Order process completed");
//         });
//     }


//     () => {
//         console.log("Order process completed");
//     }