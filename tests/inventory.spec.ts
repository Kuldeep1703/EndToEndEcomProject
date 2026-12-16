import {test,expect} from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import{inventoryPage} from '../pages/inventoryPage';


test.describe("inventory Page Tests",async () =>{

test.beforeEach(async({page})=> {

const loginPage = new LoginPage(page);

await loginPage.navigateToLoginPAge();

await loginPage.login('standard_user', 'secret_sauce');

await expect (page).toHaveURL(/inventory.html/);


});


test('verify inventory page ',async({page})=>{


const inventory = new inventoryPage(page);

await expect (inventory.PageTitle).toHaveText('Products');
await expect(page).toHaveURL(/inventory.html/);




})

test('verify product count',async({page})=>{

 const inventory = new inventoryPage(page);

 const count = await inventory.getProductCount();
 console.log(count);
 expect (count).toBe(6);


});

test('verify produceName',async({page})=>{


 const inventory = new inventoryPage(page);

 const name = await inventory.getProductName();

 console.log(name);

 expect(name.length).toBe(6);


});

test('verify product Price', async({page})=>{


 const inventory = new inventoryPage(page);

 const price =await inventory.getProductPrice();

 console.log(price);

})















})