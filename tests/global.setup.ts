import {test} from '../fixtures/common_fixture';
import {expect} from '@playwright/test';

test('golbal setup test',async({page,loginPage,commonUtils,dashboardPage})=>{
    const decryptedUsername = commonUtils.decryptData(process.env.USER_NAME!);
    const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.gotoorangehrm();
    await loginPage.loginpageehrm(decryptedUsername, decryptedPassword);
    await page.waitForURL(process.env.BASE_URL + 'web/index.php/dashboard/index');
    //pect( await page.url()).toBe(`${process.env.BASE_URL}web/index.php/dashboard/index`);
    await expect(dashboardPage.dashboardheader).toBeVisible();
    console.log('Login successfully');
    await page.context().storageState({
        path:'./playwright/.auth/auth.json'   });

});
