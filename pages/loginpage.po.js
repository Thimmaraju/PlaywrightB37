import { expect } from "@playwright/test"

export class loginpage {

   constructor(page){

         this.page = page
         this.usernameInput = page.locator('//input[@name="username"]')
         this.passwordInput = page.locator('input[name="password"]')
         this.loginBtn = page.locator('button[type="submit"]')
         this.loginError = page.locator("//p[text()='Invalid credentials']")
   }

   async launchURL(){

       await this.page.goto('/web/index.php/auth/login')
   }

   async loginWithCreds(username, password){

        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginBtn.click()
   }

   async  verifyLoginError(){

    await expect(this.loginError).toBeVisible()
   }


   async verifyLoginSuccess(){

      await expect(this.page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
   }
}