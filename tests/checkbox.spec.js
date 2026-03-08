import {test, expect} from '@playwright/test';
import { Checkbox } from '../pages/checkbox';
let checkbox;
test.beforeEach(async ({ page }) => {
  checkbox = new Checkbox(page);
  await checkbox.navigateTo();
});

test("Checkbox selection test", async ({ page }) => {
    await checkbox.expectCount(0);
    await checkbox.checkAndExpect(checkbox.checkbox1, 1);
    await checkbox.uncheckAndExpect(checkbox.checkbox1, 0);
    await checkbox.checkAndExpect(checkbox.checkbox2, 1);
    await checkbox.checkAndExpect(checkbox.checkbox3, 2);
    await checkbox.uncheckAndExpect(checkbox.checkbox2, 1);
    await checkbox.uncheckAndExpect(checkbox.checkbox3, 0);
    await checkbox.selectAll();
    await checkbox.expectCount(3);
    await checkbox.uncheckAndExpect(checkbox.checkbox2, 2);
    await checkbox.uncheckAndExpect(checkbox.checkbox1, 1);
});