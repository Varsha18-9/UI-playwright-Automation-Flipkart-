
import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import type { IWorldOptions } from '@cucumber/cucumber';
import type { Homepage } from '../pages/Homepage';

export class CustomWorld extends World {

    browser!: Browser;

    context!: BrowserContext;

    page!: Page;

    homepage!: Homepage;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(CustomWorld);

