import {test} from '../fixtures/hooks-fixtue';
import {expect} from '@playwright/test';
import pimData from '../data/pim-module-data.json';

test('[PIM] verify the user can add employee with valid data.',
    {tag:['@UAT','@smoke','@ui']},
    async({page,gotohrm,leftnavigationPage,pimPage})=>{
    await leftnavigationPage.openpimmodule();
    await pimPage.addemployeeinPIMmodule(pimData.First_Name,pimData.Middle_Name,pimData.Last_Name);
    await page.waitForTimeout(7000);
    await expect(pimPage.employeeheader).toHaveText(pimData.First_Name+" "+" "+pimData.Last_Name);
    
})