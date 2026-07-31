export class buzzPage{

    constructor(page){
        this.page = page
        this.enterPostTextInput = page.locator(`//textarea[@placeholder="What's on your mind?"]`)
        this.postButton = page.locator('//button[@type="submit"]')
    }

    async postAMessage(message){

        await this.enterPostTextInput.fill(message)
        await this.postButton.click()


    }
}