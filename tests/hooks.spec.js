
import { test, expect } from "@playwright/test"

test.afterAll(()=>{

      console.log("Afterall tests- After the last test - only once")

})

test.beforeEach(()=>{

    console.log("Before Each test")
})

test.afterEach(()=>{

    console.log("After Each test")
})

test.beforeAll(()=>{

      console.log("BeforeALL test- Before the 1st test - only once")

})



test.describe("group 1 ", () => {


    test("test case 1", () => {

        console.log("test 1")
    })


    test("test case 2", () => {

        console.log("test 2")
    })



    test("test case 3", () => {

        console.log("test 3")
    })



    test("test case 4", () => {

        console.log("test 4")
    })



})


test.describe("group 2", () => {


    test("test case 5", () => {

        console.log("test 5")
    })


    test.only("test case 6", () => {



        console.log("test 6")
    })



    test("test case 7", () => {

        console.log("test 7")
    })



    test("test case 8", () => {

        console.log("test 8")
    })



})
