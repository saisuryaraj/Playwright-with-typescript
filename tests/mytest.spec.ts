import {test,expect} from '@playwright/test';


// syntax for test case
// test("title",()=>{


//     //step1
//     //step2
//     //step3

// })
//fixture - global variable: page,browser,context


// https://universal-testing-platform.vercel.app/

test("Verify the title of the page",async ({page})=>{

    await page.goto("https://universal-testing-platform.vercel.app/");

    let title:string = await page.title();
    console.log("Title:" ,title);
    await expect(page).toHaveTitle("Universal Testing Platform");

})


test("verify the page url",async ({page})=>{

    await page.goto("https://universal-testing-platform.vercel.app/");
    let url:string = await page.url();
    console.log("URL:" ,url);
    await expect(page).toHaveURL("https://universal-testing-platform.vercel.app/");

})
