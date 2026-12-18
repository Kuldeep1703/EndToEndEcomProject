import {Page,Locator} from "@playwright/test";

export class inventoryPage {

    readonly page :Page;

    readonly PageTitle : Locator;
    
    readonly productItem : Locator;

    readonly productName : Locator;

    readonly productPrice : Locator;

    readonly AddcartButton : Locator;

    readonly CartButton : Locator;

    constructor(page:Page){

    this.page = page;

    this.PageTitle = page.locator('.title');
    this.productItem = page.locator('.inventory_item');
    this.productName =page.locator('.inventory_item_name ');
    this.productPrice =page.locator('.inventory_item_price');
    this.AddcartButton = page.locator('#add-to-cart-sauce-labs-backpack');
    this.CartButton = page.locator('.shopping_cart_link');



    }


    async getProductCount(){
    
        return await this.productItem.count();


    }

    async getProductName(){
  return await this.productName.allTextContents();

    }
   async getProductPrice(){

    return await this.productPrice.allTextContents();
  

   }

   async addToCart(productName:string){

  const product = this.productItem.filter({hasText:productName});
     await product.getByRole('button', {
        name: 'Add to cart'
    }).click();



   }

   async clickCart() {
    await this.CartButton.click();
}


}