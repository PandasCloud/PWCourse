import { test, expect } from '@playwright/test';
import { InputField } from '../pages/inputfield'; 
let inputfield;

 test.beforeEach(async ({ page }) => {
inputfield = new InputField(page);
  await inputfield.navigateTo();
});
 test('Input field functionality', async () => {
  const message = "Hello World!";

  await inputfield.expectSendDisabled();
  await inputfield.typeMessage(message);
  await inputfield.expectSendEnabled();
  await inputfield.clickSend();
  await inputfield.expectOutputMessage(message);
});
                     