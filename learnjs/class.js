
class student{


    x = 20
    studename = "Dibbanna"

    constructor(name, n1,n2){

        console.log("this is a constructor")
        console.log(name)

        console.log(n1*n2)

        console.log(this.studename)

    }

    add(n1=5,n2=9){

        console.log(n1)
        console.log(n2)
        console.log(n1+n2)
    }

    substract(v1,v2){

        return v1-v2
    }

}

const stu1 = new student("Madhu", 4,9)

// console.log(stu1.studename )

// stu1.add(8)

// const result = stu1.substract(44,22)

// console.log(result)

// stu1.printname()

const stu2 = new student("Raju")

// stu2.printname()

// // constructor 

// constructor is simply a method in side a class 
// this constuctor will be invoked automatically 


const stu3 = new student("Rajesh")