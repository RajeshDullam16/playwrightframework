import {test} from '../fixtures/hooks-fixtue';
import {expect} from '@playwright/test';
import loginData from '../data/login-module-data.json';
test.use({storageState:{
    cookies:[],
    origins:[]
}
})
test('[login] verify the user cannot login with invalid password',async({page,gotohrm,loginPage,commonUtils})=>{
    const username = commonUtils.decryptData(process.env.USER_NAME!);
    await loginPage.loginpageehrm(username,loginData.wrong_password);
    await expect(loginPage.errormessagepopup).toHaveText(loginData.invalid_credentials);
})
test('[login] verify the user cannot login with invalid username',async({page,gotohrm,loginPage,commonUtils})=>{
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginpageehrm(loginData.wrong_username,password);
    await expect(loginPage.errormessagepopup).toHaveText(loginData.invalid_credentials);
})
test('[login] verify the user cannot login with invalid username and invalid password',async({page,gotohrm,loginPage})=>{

    await loginPage.loginpageehrm(loginData.wrong_username,loginData.wrong_password);
    await expect(loginPage.errormessagepopup).toHaveText(loginData.invalid_credentials);
})