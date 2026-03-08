import { test } from "@playwright/test";
import { RadioButtons } from "../pages/radiobuttons";

let radios;

test.beforeEach(async ({ page }) => {
  radios = new RadioButtons(page);
  await radios.navigateTo();
});

test('User can select radio buttons', async () => {

  await radios.selectOptionA();
await radios.expectOutput("Opcja A");

  await radios.selectOptionB();
  await radios.expectOutput("Opcja B");

  await radios.selectOptionC();
  await radios.expectOutput("Opcja C");

});
test('Selecting another option unchecks previous one and only one is selected', async ({ page }) => {
  
  await radios.selectOptionA();
  await radios.expectOptionAChecked();
  await radios.selectOptionB();
  await radios.expectOptionBChecked();
  await radios.expectOptionANotChecked();
  await radios.expectOptionCNotChecked();


});