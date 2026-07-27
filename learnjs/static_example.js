// class employee{
 
//     static stuname = "madhu"

//     static printName(){

//         console.log("Cnu vas")
//     }


// }

// console.log(employee.stuname)

// employee.printName()


class ABC {


   x = 20 
   static y = 40

   static y = 80

   m1(){

      console.log("this is non static method")
   }

    static m2(){

      console.log("this is static method")
   }

}

const abc1 = new ABC()

abc1.m1()
ABC.m2()

console.log(ABC.y)

//this 


class XYZ {

   x = 20 
   y= 40 

   static stuname = "Srikanth"

  
   m1(){

      console.log("this is non static method m1")

   }

    m5(){

      console.log("this is non static method m5")

   }

   m2(){

      console.log("this is non static method m2 ")

      this.m1()
      this.m5()
   }

   static m3(){

      console.log("this is static method m3")

   }

   static m4(){
       this.m3()

      console.log("this is static method m4")

      console.log(this.stuname)

   }

}

const xy = new XYZ()

xy.m2()

XYZ.m4()