import{Locator,Page} from '@playwright/test';


export class DashboardPage{
    readonly page:Page;
    readonly dashboardheader:Locator;
    constructor(page:Page){
        this.page=page;
        this.dashboardheader=page.getByRole('heading',{name:'Dashboard'});
    }
    }
