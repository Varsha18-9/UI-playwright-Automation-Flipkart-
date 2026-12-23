
import {
    Given,
    When,
    Then,
    setDefaultTimeout
} from '@cucumber/cucumber';

import type { CustomWorld } from '../support/world';

setDefaultTimeout(120000);


// GIVEN: Open Flipkart

Given('I open the Flipkart website', async function (this: CustomWorld) {

    await this.homepage.openWebsite();

});


// AND: Login manually

Given('I log in to my Flipkart account', async function (this: CustomWorld) {

    await this.homepage.login();

});


// WHEN: Search for headphones

When('I search for {string}', async function (this: CustomWorld, product: string) {

    await this.homepage.searchProduct(product);

});


// AND: Open first product

When('I open the first product', async function (this: CustomWorld) {

    this.page = await this.homepage.openFirstProduct();

})
// AND: Select product option

When('I select the first available product option', async function (this: CustomWorld) {

    await this.homepage.selectProductOption();

});
// AND: Select saved delivery address manually

When(
    'I select my saved delivery address {string}',
    async function (this: CustomWorld, address: string) {

        await this.homepage.setDeliveryLocation(address);

    }
);


// AND: Add product to cart

When('I add the product to the cart', async function (this: CustomWorld) {

    await this.homepage.addToCart();

});


// THEN: Verify shopping cart

Then('I should see notebook in the shopping cart', async function (this: CustomWorld) {

    await this.homepage.openCart();

    const result = await this.homepage.verifyCart('notebook');

    if (result) {

        console.log('SUCCESS: notebook found in cart');

    } else {

        throw new Error('FAILURE: notebook not found in cart');

    }

});
