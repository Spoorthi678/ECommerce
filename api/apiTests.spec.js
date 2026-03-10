const { test, expect } = require('@playwright/test');

test('Get Products API', async ({ request }) => {

const response = await request.get('https://automationexercise.com/api/productsList')

expect(response.status()).toBe(200)

})