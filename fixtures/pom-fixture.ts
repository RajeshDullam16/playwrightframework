import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UserPage } from '../pages/UserPage';
import {LeftnavigationPage} from '../pages/LeftnavigationPage';
import { PimPage } from '../pages/PimPage';

type PomFixtureType ={

    loginPage:LoginPage;
    dashboardPage:DashboardPage;
    userPage:UserPage;
    leftnavigationPage:LeftnavigationPage;
    pimPage:PimPage;

}
export const test = baseTest.extend<PomFixtureType>({
        loginPage:async({page},use)=>{
           
            await use(new LoginPage(page));
        },

        dashboardPage:async({page},use)=>{
            await use(new DashboardPage(page));
        },
        userPage:async({page},use)=>{
            await use(new UserPage(page));
        },
        leftnavigationPage:async({page},use)=>{
            await use(new LeftnavigationPage(page));
        },
        pimPage:async({page},use)=>{
            await use(new PimPage(page));
        }
})