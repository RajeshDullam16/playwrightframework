import {Page, Locator} from '@playwright/test';


export class PimPage{
    readonly page:Page;
    readonly addemployee:Locator;
    readonly firstnameinput:Locator;
    readonly middlenameinput:Locator;
    readonly lastnameinput:Locator;
    readonly savebutton:Locator;
    readonly employeeheader:Locator;
    constructor(page:Page){
        this.page=page;
        this.addemployee=page.locator("//button[text()=' Add ']");
        this.firstnameinput=page.getByRole('textbox',{name:'First Name'});
        this.middlenameinput=page.getByRole('textbox',{name:'Middle Name'});
        this.lastnameinput=page.getByRole('textbox',{name:'Last Name'});  
        this.savebutton=page.getByRole('button',{name:'Save'});  
        this.employeeheader=page.locator(".orangehrm-edit-employee-name");
    }
    async addemployeeinPIMmodule(firstname:string,middlename:string,lastname:string){
        await this.addemployee.click();
        await this.firstnameinput.fill(firstname);
        await this.middlenameinput.fill(middlename);
        await this.lastnameinput.fill(lastname);
        await this.savebutton.click();
    }

}


