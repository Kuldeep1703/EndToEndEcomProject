import {test,expect} from '@playwright/test';

import{LoginPage} from '../pages/loginPage.js';

test ('verify successfull login', async({page})=>{

const loginPage = new LoginPage(page);

await loginPage.navigateToLoginPAge();

await loginPage.login('standard_user', 'secret_sauce');

await expect (page).toHaveURL(/inventory.html/);







})