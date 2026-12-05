import {Locator, Page} from '@playwright/test';

export class LeftnavigationPage{
    readonly page:Page;
    readonly leftnavigationlink:Locator;
    constructor(page:Page){
        this.page=page;
        this.leftnavigationlink=page.locator("//span[text()='PIM']");
    }
    async openpimmodule(){
        await this.leftnavigationlink.click();
    }
}