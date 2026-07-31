import { expect } from "@playwright/test"

export class addEmployeePage{

     constructor(page){

        this.page =page
        this.addEmployeeSubMenu = page.getByText('Add Employee')
        this.firstNameInput = page.locator('input[name="firstName"]')
        this.lastNameInput  = page.locator('input[name="lastName"]')
        this.saveBtn = page.locator('//button[@type="submit"]')
        this.employeeIDInput = page.locator('(//input[@class="oxd-input oxd-input--active"])[2]')
        this.personalDetails = page.locator("//h6[text()='Personal Details']")
     }

     async navigateToAddEmployee(){

        await  this.addEmployeeSubMenu.click()
     }

     async addEmployeeWithBasicDetails(firstname, lastname, empid){

        await this.firstNameInput.fill(firstname)
        await this.lastNameInput.fill(lastname)
        await this.employeeIDInput.fill(empid)
        await this.saveBtn.click()
     }

     async verifyEmployeeCreationSuccess(){

        await expect(this.personalDetails).toBeVisible()
     }
}