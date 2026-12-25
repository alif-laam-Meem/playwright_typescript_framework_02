import type { Locator, Page } from '@playwright/test';

interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Cart plus the short checkout flow that starts from it. */
export class CartPage {
  readonly itemNames: Locator;
  readonly confirmation: Locator;
  readonly items: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
    this.confirmation = page.getByTestId('complete-header');
    this.items = page.getByTestId('inventory-item');
    this.error = page.getByTestId('error');
  }

  async removeProduct(productName: string) {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async fillCustomerInfo(customer: Customer) {
    await this.page.getByTestId('checkout').click();
    await this.page.getByTestId('firstName').fill(customer.firstName);
    await this.page.getByTestId('lastName').fill(customer.lastName);
    await this.page.getByTestId('postalCode').fill(customer.postalCode);
    await this.page.getByTestId('continue').click();
  }

  async checkout(customer: Customer): Promise<void> {
    await this.fillCustomerInfo(customer);
    await this.page.getByTestId('finish').click();
  }
}
