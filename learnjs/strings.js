

str = ''  // empty string 

str ="Raju"
str = 'Raju'
str = `Raju`

str = "1. Understaning requirements\n2. writing test cases\n3. Writing test plan\n4. test execution\n5. bug reporting\n6. Automation scripts developed"

console.log(str)

//string literals 

str1 = "Srikanth"
str2= "Ravi"


str3 = `${str1} and ${str2} are best friends`

console.log(str3)

str = "Javascript"

console.log(str.length)

console.log(str[0])
//charAt()

console.log(str.charAt(0))

//concat

str1 = "Username"
str2 = "Password"

str3 = str1.concat(str2)

console.log(str3)

// toUpperCase()

str = "This Is A Sample string".toUpperCase()

console.log(str)

// toLowerCase()

str6 = `THIS IS A Sample STRING`.toLowerCase()
console.log(str6)

//trim()

x = "     Raju G     ".trim()

console.log(x)

y = "     Raju G     ".trimStart()

console.log(y)

z = "     Raju G     ".trimEnd()

console.log(z)

//strings immutable 

str = "Raja"

str[3] = "u"

console.log(str)

// replace

// replaceAll

str = "Laxshmikanth".replace("a", "k")

console.log(str)

str2 = "this is js calss".replaceAll("s", "str").replaceAll("i", "a")

console.log(str2)

str = "Raju".repeat(7)

console.log(str)



str = "raju\tg"

console.log(str)

str = "Javascript class".includes("Java")  //true


//for of 

str = "Javascript"

for(let char of str){

    console.log(char)
}


let num = "5";
console.log(num.padStart(2, "0"));
// 05