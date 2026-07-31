
import { test, expect } from "@playwright/test"


test.describe("group 1 ", () => {


    test.only("test case 1", () => {

        console.log("test 1")
    })


    test("test case 2", () => {

        console.log("test 2")
    })



    test("test case 3", () => {

        console.log("test 3")
    })



    test("test case 4", () => {
     test.fixme()
        expect(3).toBe(6)
        console.log("test 4")
    })



})


test.describe("group 2", () => {


    test.only("test case 5", () => {

        console.log("test 5")
    })


    test("test case 6", () => {



        console.log("test 6")
    })



    test("test case 7", () => {

        console.log("test 7")
    })



    test("test case 8", () => {

        console.log("test 8")
    })



})

