import {test,expect} from "@playwright/test";

import { LoginPage } from "../pages/loginPage";
import{inventoryPage} from "../pages/inventoryPage";
import {CartPage} from "../pages/CartPage";

test('verify CartPage',async({page})=>{

  const login = new LoginPage(page);
  const inventory = new inventoryPage(page);
  const cart = new CartPage(page);

  

  await login.navigateToLoginPAge(); 

  await login.login('standard_user', 'secret_sauce');

  await inventory.addToCart("Sauce Labs Backpack");

  await inventory.clickCart()

  await expect(cart.pageTitle).toHaveText('Your Cart');

  await expect(cart.ProductName).toHaveText("Sauce Labs Backpack");

  await expect(cart.CartItem ).toHaveCount(1);

  const price=  cart.ProductPrice;

  console.log(await price.textContent());

  await expect(price).toHaveText("$29.99");

  await cart.removeCartItem();

  await expect (cart.CartItem).toHaveCount(0);
 
  
   



})