
import {
    BeforeAll,
    AfterAll,
    Before,
    After,
    Status,
    setDefaultTimeout
} from '@cucumber/cucumber';

import { chromium } from '@playwright/test';

import type { Browser } from '@playwright/test';

import { Homepage } from '../pages/Homepage';

import type { CustomWorld } from './world';

setDefaultTimeout(60 * 1000);

let browser: Browser;

BeforeAll(async function () {

    const channel = process.env.BROWSER ?? 'msedge';

    browser = await chromium.launch({
        channel,
        headless: process.env.HEADLESS === 'true'
    });

});

Before(async function (this: CustomWorld) {

    this.browser = browser;

    this.context = await browser.newContext({
        viewport: { width: 1280, height: 720 }
    });

    this.page = await this.context.newPage();

    this.homepage = new Homepage(this.page, this.context);

});

After(async function (this: CustomWorld, { result }) {

    if (result?.status === Status.FAILED) {

        const screenshot = await this.page.screenshot();

        this.attach(screenshot, 'image/png');

    }

    await this.page.close();

    await this.context.close();

});

AfterAll(async function () {

    await browser.close();

});
