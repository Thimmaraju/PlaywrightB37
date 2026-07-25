
n1 = 7568430984095683409154654671n
n2 = 5n

//7568430984095683409154654676

console.log(n1+n2)

//>2^53 

//Big Integeger 

//=================================================

//coersion 

console.log("Raju"+"G"+"Blr")  // Concatination

console.log(7+8+2)

console.log(7+"7")  // 77    // "77"  // Coersion 


x = "6"+4+"5"+6+4

console.log(typeof(x))    //"64564"

// 25 // 205  //10510  //10564


console.log(10*"5")


console.log(10 -"25") //-15

console.log(10 - "Raju")  //NaN 

console.log(10 -undefined)

console.log(10+undefined)  //10n // undefiuned // 10NaN

//300 tests failed 

vehicleprice = 12345

deliverycharge = undefined

totalamout= vehicleprice + deliverycharge 

console.log(totalamout)


//================================================================


str = "45"

console.log(str)

n1 = Number(str)  //45

console.log(n1)

n2 = 60

str2 = String(n2)  // "60"


console.log(typeof(str2))


str = Number("Raju")
console.log(str)

str = "10.7" , str ="10.8"

n3 = parseInt(str)

console.log(n3)

n4 = parseFloat(str)

console.log(n4)

// 10.7 -> 11

// 10.4 -> 10 

// 10.5  -> 10

console.log(Math.PI)
console.log(Math.E)

x = Math.round(10.4)

console.log(x)


x = Math.ceil(10.1)

console.log(x)

x = Math.floor(10.9)

console.log(x)

console.log(Math.sign(-21))  //-1


console.log(Math.min(12,5,6,54,23,98,12,23,27,34,87))

console.log(Math.max(12,5,6,54,23,98,12,23,27,34,87))

console.log(Math.random())

console.log(Math.pow(2,5))

console.log(2**5)


console.log(Math.sqrt(81))


// DDMMYY
// DDMMMYYYY

// MMDDYYYY
// YYYYMMDD

//moment - npm 

const moment = require('moment');

x = moment().format('dddd');

console.log(x)

console.log(moment().format('YYYY/MMM/DD'))


n1 = "69"
n2 = "95"

n3 = "164"

//n1+n2  // "6995"  "164"