
// const result = new Promise((resolve, reject) => {

//    const marks = 60
//   if (marks>=35) {
//     resolve("Congratulations! You passed.");
//   } else {
//     reject("Sorry! You failed.");
//   }
// });

// //console.log(result)


// //Promise { 'Congratulations! You passed.' }

// // .then
// // .catch 

// result.then( message => console.log(message))
//     .catch(message => console.log(message))


// const p2 = Promise.resolve({username:"Admin", password: "Admin123"})

// p2.then( obj => console.log(obj.password))


// const p3 = Promise.reject([1,5,6,7,8,9])

// p3.catch(arr => console.log(arr[4]))

  

// // 3 states 

// // Pending 

// // resolve .then 
// // reject  .catch


 function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("User fetched");
            resolve({ id: 1, name: "Raju" });
        }, 1000);
    });
}



function getOrders(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Orders fetched");
            resolve(["Laptop", "Mobile"]);
        }, 1000);
    });
}

function makePayment(order) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`Payment completed for ${order}`);
            resolve("Order process completed");
        }, 1000);
    });
}


getUser()
    .then(user => {
        return getOrders(user.id);
    })
    .then((orders) => {
        return makePayment(orders[1]);
    })
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });