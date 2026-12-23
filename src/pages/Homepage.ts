
import { Page, BrowserContext } from 'playwright';

export class Homepage {

    constructor(public page: Page, private context: BrowserContext) {}


    // 1. Open Flipkart

    async openWebsite() {

        await this.page.goto('https://www.flipkart.com/');

        console.log('Flipkart opened successfully');
    }


    // 2. Login manually

    async login() {

        console.log('Please login to your Flipkart account');

        await this.page.pause();

        console.log('Login completed');

    }


    // 3. Search for a product

    async searchProduct(product: string) {

        const searchBox = this.page.locator(
            'input[name="q"]:not([readonly])'
        );

        await searchBox.waitFor({
            state: 'visible'
        });

        await searchBox.fill(product);

        await searchBox.press('Enter');

        await this.page.waitForLoadState('domcontentloaded');

        console.log('Product search completed');

    }


    // 4. Open first product

    // 4. Open first product

async openFirstProduct(): Promise<Page> {

    await this.page.waitForTimeout(3000);

    const firstProduct = this.page.locator(
        'a[href*="/p/"]'
    ).first();

    await firstProduct.waitFor({
        state: 'visible',
        timeout: 15000
    });

    // Wait for a new tab if the product opens separately
    const newPagePromise = this.context.waitForEvent(
        'page',
        { timeout: 3000 }
    ).catch(() => null);

    await firstProduct.click();

    const productPage = await newPagePromise;

    const activePage: Page = productPage ?? this.page;

    await activePage.waitForLoadState('domcontentloaded');

    this.page = activePage;

    console.log('First product opened');

    return activePage;
}


// Select saved delivery address

// 5. Manually select delivery address

async setDeliveryLocation(address: string) {

    console.log('Please select your delivery address: ' + address);

    console.log('Waiting for manual delivery location selection...');

    await this.page.pause();

    console.log('Delivery location selection completed.');

}
    // 5. Select product option if available
       
async selectProductOption() {

    console.log('Checking product options...');

    const options = this.page.locator(
        '[role="radio"]:visible, input[type="radio"]:visible'
    );

    const count = await options.count();

    console.log(`Visible radio options found: ${count}`);

    if (count > 0) {

        const firstOption = options.first();

        if (await firstOption.isEnabled()) {

            await firstOption.click();

            console.log('First radio option selected');

        } else {

            console.log('First radio option is disabled');
        }

    } else {

        console.log('No radio options found. No selection made.');
    }
}




    // 6. Add product to cart




async addToCart() {

    console.log('Looking for Add to Cart button...');

    const addButton = this.page.getByText(
        'Add to cart',
        { exact: true }
    ).first();

    console.log('Matching elements:', await addButton.count());

    await addButton.waitFor({
        state: 'visible',
        timeout: 15000
    });

    await addButton.scrollIntoViewIfNeeded();

    await addButton.click({ trial: true });

    console.log('Trial click successful.');

    // Monitor network requests
    this.page.on('request', request => {

        const url = request.url().split('?')[0];

        if (
            request.method() === 'POST' ||
            /cart|basket|bag|add/i.test(url)
        ) {
            console.log(
                'NETWORK REQUEST:',
                request.method(),
                url
            );
        }
    });

    // Monitor network responses
    this.page.on('response', response => {

        const request = response.request();
        const url = response.url().split('?')[0];

        if (
            request.method() === 'POST' ||
            /cart|basket|bag|add/i.test(url)
        ) {
            console.log(
                'NETWORK RESPONSE:',
                response.status(),
                url
            );
        }
    });

    // Actual click
    await addButton.click();

    console.log('Actual click completed.');

    await this.page.waitForTimeout(5000);

    console.log('Add to Cart action completed.');
}

    // 7. Open shopping cart

    async openCart() {

        await this.page.waitForTimeout(2000);

        await this.page.goto(
            'https://www.flipkart.com/viewcart'
        );

        await this.page.waitForLoadState('domcontentloaded');

        await this.page.waitForTimeout(3000);

        console.log('Shopping cart opened');

    }


    // 8. Verify product in cart

    async verifyCart(product: string): Promise<boolean> {

        const cartContent = await this.page.locator('body').innerText();

        return new RegExp(product, 'i').test(cartContent);

    }

}
