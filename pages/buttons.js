import { expect } from "@playwright/test";

export class Buttons {
    constructor(page) {
        this.page = page;
        this.url = 'playground/';
        this.clickableButton = this.page.locator('#btn-click-me');
        this.clickableButtonStatus = this.page.getByTestId('btn-state');
        this.initalStatus = 'Status: idle';
        this.clickedStatus = 'Status: clicked';
        this.timerButton = this.page.getByTestId('timer-btn');
        this.timerResult = this.page.getByTestId('timer-result');
        this.status ={
            waitingStatus: 'Waiting for click',
            processingStatus: 'Processing...',
            completeStatus: 'Complete'
        }
    }
    async navigateTo() {
        await this.page.goto(this.url);
    }
    async clickButtonInGivenState(initial) {

        if (initial) {
            await expect(this.clickableButtonStatus).toContainText(this.initalStatus);
            await this.clickableButton.click();
            await expect(this.clickableButtonStatus).toContainText(this.clickedStatus);
        }
        else {
            await expect(this.clickableButtonStatus).toContainText(this.clickedStatus);
            await this.clickableButton.click();
            await expect(this.clickableButtonStatus).toContainText(this.initalStatus);
        }
    }
    async waitForStatus(status, timeout = 7000) {
        await expect(this.timerResult).toHaveText(status, { timeout });
    }
    async clickTimerButton(timeout=7000) {
        await this.timerButton.click();
        await this.waitForStatus(this.status.processingStatus);
        await this.waitForStatus(this.status.completeStatus, timeout);
    }


    async clickTimerButtonMultipleTimes(times) {
        for(let i=0;i<times;i++) {
            await this.clickTimerButton();
        }
    }
}

module.exports = { Buttons }