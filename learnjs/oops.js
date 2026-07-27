//    class A{

    
//      printname(value){
	  
//         this.name = value   // setter method 
	
// 	 }
	 
// 	 printmessage(){
	  
// 	    console.log("Hey Hi good Morning : "+ this.name) // getter method 
// 	 }
   
   
//    }
   
//    const a1 = new A()

//    a1.printname("Madhu")

//    a1.printmessage()

// class A{

//     m1(){

//         console.log("This is M1")
//     }
//     m2(){

//         console.log("This is M2")
//     }
// }


// class B  {

//     m3(){

//         console.log("This is M3")
//     }
//     m4(){

//         console.log("This is M4")
//     }
// }

// class C extends B  {

//     m5(){

//         console.log("This is M5")
//     }
//     m6(){

//         console.log("This is M6")
//     }
// }

// const b1 = new C()

// b1.m1() // Parent 
// b1.m4() // child
// b1.m5() // from c 


class A{

    m1(){

        console.log("This is M1 from Parent")
    }
    m2(){

        console.log("This is M2")
    }

    add(n1,n2){

        console.log(n1+n2)
    }
}


class B extends A {

    m1(){

        console.log("This is M1 from child")
    }
    m4(){

        console.log("This is M4")
    }

    add(n1,n2,n3){

        console.log(n1+n2+n3)
    }
}

// const b1 = new B()
// b1.m1()  // Method Overrding 

// b1.add(6,9) // Method Overrding 


const a1 = new A()

a1.m1()
a1.add(3,5,9) // Method Overloading 