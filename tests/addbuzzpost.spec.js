import {test, expect} from "@playwright/test"
import { loginpage } from "../pages/loginpage.po"
import { dashBoardPage } from "../pages/dashboardpage.po"
import { buzzPage } from "../pages/buzzpage.po"

import logindata  from "../testdata/login.json"



test("Verify Post a Buzz", async ({page}) =>{

    const login = new loginpage(page)

    const dashbrd = new dashBoardPage(page)

    const buzz = new buzzPage(page)

    await login.launchURL()
    await login.loginWithCreds(logindata.username, logindata.password)
    await login.verifyLoginSuccess()
    await dashbrd.navigateToBuzz()
    await buzz.postAMessage("hey Hi Good Mng ")

})