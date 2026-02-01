const {test, expect} = require('@playwright/test');

test('First test case', async ({browser})=>
{
 
const contex = await browser.newContext();
const page = await contex.newPage();   

const userName = page.locator("input#username");
const signInBtn = page.locator("#signInBtn");
const password = page.locator("input#password");
const CartTitle = page.locator(".card-body a")

await page.goto('https://rahulshettyacademy.com/loginpagePractise');
console.log(await page.title());

await userName.fill("rahulshettyacademy");
await password.fill("password");
await signInBtn.click();
console.log(await page.locator("[style*='block']").textContent());
    expect(page.locator("[style*='block']").textContent("Incorrect"));

await password.fill("");
await page.locator("input#password").fill("Learning@830$3mK2");
await signInBtn.click();
// console.log(await CartTitle.first().textContent());
console.log(await CartTitle.nth(1).textContent());
console.log(await CartTitle.last().textContent());
const allPageTitles =await CartTitle.allTextContents();
console.log(allPageTitles);

});

// test('second test case', async ({ page})=>
// {

// await page.goto('https://www.google.com/');
// console.log(await page.title());
// await expect(page).toHaveTitle("Google");


// });