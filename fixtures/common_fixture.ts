import {test as baseTest} from '../fixtures/pom-fixture';
import CommonUtils from '../utils/CommonUtils';

type FixtureType ={
    commonUtils:CommonUtils;
}

export const test = baseTest.extend<FixtureType>({
    commonUtils:async({page},use)=>{
        await use(new CommonUtils());
    }
})