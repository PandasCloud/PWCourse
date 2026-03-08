import {expect} from "@playwright/test";

export class InputField {
    constructor(page) {
        this.page = page;
        this.url = 'playground/';
        this.inputField = page.getByTestId('msg-input');
        this.sendButton = page.getByTestId('msg-send');
        this.outputMessage = page.getByTestId("msg-output");
    }

    async navigateTo() {
    await this.page.goto(this.url);
   }

  async typeMessage(message) {
    await this.inputField.fill(message);
  }

  async clickSend() {
    await this.sendButton.click();
  }
 async expectSendDisabled() {
    await expect(this.sendButton).toBeDisabled();
  }
  async expectSendEnabled() {
    await expect(this.sendButton).toBeEnabled();
  }

  async expectOutputMessage(message) {
    await expect(this.outputMessage).toContainText(message);
  }
}

module.exports = { InputField };