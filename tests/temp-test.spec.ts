import {test} from '../fixtures/hooks-fixtue';
import {expect} from '@playwright/test';


test('Navigate to OrangeHRM',async({page,gotohrm})=>{
  console.log(await page.url());
});
test('Navigate to OrangeHRM and log out',async({page,gotohrm,logout})=>{
   console.log(await page.url());
   await expect(page).toHaveTitle('OrangeHRM');
});