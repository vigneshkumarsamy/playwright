import { test, expect } from '@playwright/test';
import { HomePage } from '../POM/homepage';
import { MensShoesPage } from '../POM/mensshoes';
import { CartPage } from '../POM/cart';

test('Decathlon', async ({ page }) => {
const homepage = new HomePage(page);
const mensshoespage = new MensShoesPage(page);
const cartpage = new CartPage(page);
  await homepage.decathlonhomepage('mens walking shoes');  
  await mensshoespage.selectMensShoes('Price: Low to High','Men Walking Shoes with Breathable Mesh, Cushioning, PW 100 - Black MRP ₹ ','Men Walking Shoes with Breathable Mesh, Cushioning, PW 100 - Blue','10.5');
await cartpage.verifyCart();
 
});

