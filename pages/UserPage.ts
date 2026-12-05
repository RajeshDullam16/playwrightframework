import{Locator,Page} from'@playwright/test';

export class UserPage{
    readonly page:Page;
    readonly usermenu:Locator;
    readonly logoutbutton:Locator;
    constructor(page:Page){
        this.page=page;
        this.usermenu=page.locator(".oxd-userdropdown-name");
        this.logoutbutton=page.locator("//a[text()='Logout']");
    }
    async logout(){
        await this.usermenu.click();
        await this.logoutbutton.click();
    }



}

