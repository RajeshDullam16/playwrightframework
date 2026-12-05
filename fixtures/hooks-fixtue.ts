import {test as baseTest} from '../fixtures/common_fixture';

type HooksFixtureType = {
    gotohrm: void;
    logout: void;
}

export const test = baseTest.extend<HooksFixtureType>({
    gotohrm:async({loginPage},use)=>{
        await loginPage.gotoorangehrm();
        await use();
    },
    logout:async({userPage},use)=>{
        await use();
        await userPage.logout();
    }
});