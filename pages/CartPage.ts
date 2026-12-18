import {Page,Locator} from "@playwright/test";

export class CartPage{

readonly page :Page;
readonly pageTitle : Locator;
readonly CartItem : Locator;
readonly ProductName : Locator;
readonly ProductPrice :Locator;
readonly RemoveButton : Locator;
readonly CheckoutButton :Locator;
readonly ContinueShoppingButton :Locator;


constructor(page:Page) {

    this.page = page;
    this.pageTitle= page.locator(".title");
    this.CartItem = page.locator(".cart_item");
    this.ProductName= page.locator(".inventory_item_name");
    this.ProductPrice =page.locator(".inventory_item_price");
    this.RemoveButton = page.locator("#remove-sauce-labs-backpack");
    this.CheckoutButton = page.locator("#checkout");
    this.ContinueShoppingButton = page.getByRole('button',{name:"Continue Shopping"});

}

async removeCartItem(){

await this.RemoveButton.click();

}

async clickCheckoutButton(){

await this.CheckoutButton.click();


}

async clickCountinueShopping(){

await this.ContinueShoppingButton.click();

}



}





