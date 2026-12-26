import { test, expect } from '../fixtures';
import { credentials } from '../test-data/credentials';

test('standard user can log in successfully', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
  await loginPage.expectLoginSuccessful();
});

test('locked out user sees error message', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(credentials.lockedOutUser.username, credentials.lockedOutUser.password);
  await loginPage.expectErrorMessage('Epic sadface: Sorry, this user has been locked out.');
});
