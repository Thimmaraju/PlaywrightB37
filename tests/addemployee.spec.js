import {test, expect} from "@playwright/test"
import { loginpage } from "../pages/loginpage.po"
import { dashBoardPage } from "../pages/dashboardpage.po"
import { addEmployeePage } from "../pages/addemployeepage.po"
import logindata from "../testdata/login.json"

import { faker } from "@faker-js/faker"


test("Verify Add Employee with Mandatory Details", async ({page}) =>{
  
    const login = new loginpage(page)
    const dashboard = new dashBoardPage(page)
    const addemp = new addEmployeePage(page)

    await login.launchURL()
    await login.loginWithCreds(logindata.username, logindata.password)
    await login.verifyLoginSuccess()
    await dashboard.navigateToPIM()
    await addemp.navigateToAddEmployee()
    await addemp.addEmployeeWithBasicDetails(faker.person.firstName(), faker.person.lastName(), faker.string.alphanumeric(5))
    await addemp.verifyEmployeeCreationSuccess()

})