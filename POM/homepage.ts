import {test,Page} from '@playwright/test';
export class HomePage{
    private page: Page;
    constructor(page: Page){
        this.page=page;
}
    async decathlonhomepage(productname:string){
        await this.page.goto('https://www.decathlon.in/');
  await this.page.waitForLoadState('domcontentloaded');
  const titletext = await this.page.title();
  console.log(titletext);
  await this.page.getByText('Search for  ').first().click();
  await this.page.getByPlaceholder('search').fill(productname);
  await this.page.keyboard.press('Enter');
  await this.page.waitForLoadState('domcontentloaded');  
  }

}
