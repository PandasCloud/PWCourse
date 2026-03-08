import { expect } from "@playwright/test";

export class RadioButtons {
  constructor(page) {
    this.page = page;
    this.url = 'playground/';
    this.optionA = page.getByTestId("radio-a");
    this.optionB = page.getByTestId("radio-b");
    this.optionC = page.getByTestId("radio-c");
    this.radioOutput = page.getByTestId("radio-output");
  }
  async navigateTo() {
    await this.page.goto(this.url);
    }
  async selectOptionA() {
    await this.optionA.check();
  }

  async selectOptionB() {
    await this.optionB.check();
  }

  async selectOptionC() {
    await this.optionC.check();
  }

  async expectOptionAChecked() {
    await expect(this.optionA).toBeChecked();
  }

  async expectOptionBChecked() {
    await expect(this.optionB).toBeChecked();
  }

  async expectOptionCChecked() {
    await expect(this.optionC).toBeChecked();
  }

  async expectOutput(option) {
    await expect(this.radioOutput).toContainText(option);
  }

  async expectOptionANotChecked() {
    await expect(this.optionA).not.toBeChecked();
  }
  async expectOptionBNotChecked() {
    await expect(this.optionB).not.toBeChecked();
  } 
    async expectOptionCNotChecked() {  
    await expect(this.optionC).not.toBeChecked();
  }
}