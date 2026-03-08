import {expect} from "@playwright/test";
export class Checkbox {
    constructor(page) {
        this.page = page;
        this.url = 'playground/';
        this.checkbox1 = page.getByTestId('chk-1');
        this.checkbox2 = page.getByTestId('chk-2');
        this.checkbox3 = page.getByTestId('chk-3');
        this.counter = page.getByTestId("checkbox-count");
    } 
async navigateTo() {
    await this.page.goto(this.url);
  }    

  async expectCount(count) {
    await expect(this.counter).toContainText(`Zaznaczone: ${count}/3`);
  }

  async toggle(checkbox) {
    await checkbox.click();
  }

  async selectAll() {
    await this.checkbox1.check();
    await this.checkbox2.check();
    await this.checkbox3.check();
  }

  async deselectAll() {
    await this.checkbox1.uncheck();
    await this.checkbox2.uncheck();
    await this.checkbox3.uncheck();
  }

  async checkAndExpect(checkbox, expectedCount) {
    await checkbox.check();
    await this.expectCount(expectedCount);
  }

  async uncheckAndExpect(checkbox, expectedCount) {
    await checkbox.uncheck();
    await this.expectCount(expectedCount);
  }
}