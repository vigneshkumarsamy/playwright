import {Page} from '@playwright/test';
export class CartPage{
    private page: Page;
    constructor(page: Page){
        this.page=page;
    }
    async verifyCart(){
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForTimeout(6000); 
  if(await this.page.locator('.btn-close').isVisible()){
    await this.page.locator('.btn-close').click();
  }
  await this.page.getByRole('link',{name:'cart',exact:true}).click();
  await this.page.waitForLoadState('networkidle');
  await this.page.screenshot({ path: 'decathlon_cart.png', fullPage: true });
  await this.page.waitForTimeout(5000);
}}