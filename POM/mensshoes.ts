import {test, Page} from '@playwright/test';
export class MensShoesPage{
    private page: Page;
    constructor(page: Page){
        this.page=page;
}
    async selectMensShoes(sort:string,shoe:string,color:string,size:string){
        await this.page.getByText('Most Relevant').nth(0).click();
  await this.page.getByRole('link',{name:sort}).click();
  await this.page.getByRole('link',{name:shoe}).click();
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.getByAltText(color).click();
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.getByText(size,{exact:true}).click();
  await this.page.waitForLoadState('domcontentloaded');
  await this.page.getByRole('button', { name: 'addToCart' }).click();
    }


}