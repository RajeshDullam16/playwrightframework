import {Locator, Page} from '@playwright/test';

export class LoginPage {
        readonly page: Page;
        readonly usernameinput:Locator;
        readonly passwordinput:Locator;
        readonly loginbutton:Locator;
        readonly errormessagepopup:Locator;
    constructor(page: Page) {
        this.page= page;
        this.usernameinput=page.getByRole('textbox',{name:'username'});
        this.passwordinput=page.getByRole('textbox',{name:'password'});
        this.loginbutton=page.getByRole('button',{name:'Login'});
        this.errormessagepopup= page.getByText('Invalid credentials');

    }
   async  gotoorangehrm(){
     await  this.page.goto(`${process.env.BASE_URL}web/index.php/auth/login`);
    }
    async loginpageehrm(Username:string,Password:string){
        await this.usernameinput.fill(Username);
        await this.passwordinput.fill(Password);
        await this.loginbutton.click();

    }

}