
/*

DOM : an api interface provided by the browser to access and manipulate the HTML and CSS of a web page.

// builtin locators 
// 1. page.locator(selector) - returns a locator for the given selector
// 2. page.getByRole(role,options) - returns a locator for the given role and options
// 3. page.getByLabel(label,options) - returns a locator for the given label and options
// 4. page.getByPlaceholder(placeholder,options) - returns a locator for the given placeholder and options
// 5. page.getByText(text,options) - returns a locator for the given text and options
// 6. page.getByTestId(testId,options) - returns a locator for the given test id and options
// 7. page.getByTitle(title,options) - returns a locator for the given title and options
// 8. page.getByAltText(altText,options) - returns a locator for the given alt text and options
*/


import {test,expect,Locator} from '@playwright/test';

test("playwright locators",async ({page})=>{

    await page.goto("https://universal-testing-platform.vercel.app/");

    // 8. page.getByAltText(altText,options) - returns a locator for the given alt text and options
    //use this locator to click on the image or area with alt text "Universal Testing Platform"
    
    const logo:Locator=page.getByAltText("Universal Testing Platform")
    await expect(logo).toBeVisible();
    await logo.click();

    // 5. page.getByText(text,options) - returns a locator for the given text and options
    //use this locator to find the non interactive element like div, span, p etc"
    // for interactive elements like button,a,input etc use getByRole locator instead of getByText locator

    /*
    const textElement:Locator=page.getByText("Practice labs")
    await expect(textElement).toBeVisible();
    await textElement.click();

    */
    
    await expect(page.getByText("Practice labs")).toBeVisible();    //provided string
    await expect(page.getByText("Focused pages for UI automation")).toBeVisible(); //provided substring
    await expect(page.getByText(/Focused\s+pages\s+for\s+UI\s+automation/)).toBeVisible(); //provided string with exact match

    // 2. page.getByRole(role,options) - returns a locator for the given role and options
    /*
    role locators include buttons,checkboxes,radio buttons,links,headings,images,lists,table etc
    and follow w3c accessibility standards for roles and attributes
    prefer for interactive elements like button,a,input etc use getByRole locator instead of getByText locator
    */
    await page.getByRole('link',{name:'Practice login'}).click();
    await expect(page.getByRole('heading',{name:'Practice login'})).toBeVisible();

    await page.waitForTimeout(5000);
    // 3. page.getByLabel(label,options) - returns a locator for the given label and options
    /*
    only in the forms we can see labels for input fields, checkboxes, radio buttons etc
    */
    await page.getByLabel('Username').fill('learner');
    await page.waitForTimeout(1000);
    await page.getByLabel('Password').fill('practice123');
    await page.waitForTimeout(1000);
    //await page.getByRole('button', { name: 'sign-in' }).click();

    // 4. page.getByPlaceholder(placeholder,options) - returns a locator for the given placeholder and options
    /*
    best for 

    */



})