
export class dashBoardPage{

    constructor(page){

        this.page =page
        this.PIMMenu = page.locator('//a[@href="/web/index.php/pim/viewPimModule"]')
        this.Buzzmenu = page.locator('//a[@href="/web/index.php/buzz/viewBuzz"]')
    }

    async navigateToPIM(){

        await this.PIMMenu.click()
    }

     async navigateToBuzz(){

        await this.Buzzmenu.click()
    }
}