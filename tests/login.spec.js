import {test, expect} from "@playwright/test"

import { loginpage } from "../pages/loginpage.po"



test("verify Login With valid credentials ", async ({page}) =>{

    const login = new loginpage(page)

    await login.launchURL()
    await login.loginWithCreds(process.env.APP_USERNAME, process.env.APP_PASSWORD)
    await login.verifyLoginSuccess()


})


test("verify Login With Invalid usernmame and validpassword ", async ({page}) =>{

    const login = new loginpage(page)

    await login.launchURL()
    await login.loginWithCreds("kdsvbfvhdb", process.env.APP_PASSWORD)
    await login.verifyLoginError()


})

test("verify Login With valid usernmame and Invalidpassword ", async ({page}) =>{

    const login = new loginpage(page)

    await login.launchURL()
    await login.loginWithCreds(process.env.APP_USERNAME, "sfkjnvkj")
    await login.verifyLoginError()


})

test("verify Login With INvalid usernmame and Invalidpassword ", async ({page}) =>{

    const login = new loginpage(page)

    await login.launchURL()
    await login.loginWithCreds("merbhdfgfd", "sfkjnvkj")
    await login.verifyLoginError()


})