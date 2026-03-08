import { test, expect } from '@playwright/test';
import { Buttons } from '../pages/buttons';
let buttons;

test.beforeEach(async ({ page }) => {
buttons = new Buttons(page);
  await buttons.navigateTo();
});


test('Button section - button displays correct status after clicking', async ({ page }) => {


  await buttons.clickButtonInGivenState(true);
  await buttons.clickButtonInGivenState(false);

});


test('Button with timer - single click', async ({ page }) => {


await buttons.waitForStatus(buttons.status.waitingStatus);
await buttons.clickTimerButton();

  

});

test('Button with timer - multiple click', async ({ page }) => {
 
  await buttons.waitForStatus(buttons.status.waitingStatus);
  await buttons.clickTimerButtonMultipleTimes(3);

});