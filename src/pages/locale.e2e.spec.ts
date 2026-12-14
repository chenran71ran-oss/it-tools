import { expect, test } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('Defaults to Simplified Chinese and remembers the selected language', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await page.getByRole('button', { name: '搜索' }).click();
  await page.getByPlaceholder('搜索工具或命令…').fill('JSON 格式化');
  await page.getByRole('option', { name: /JSON 格式化/ }).first().click();
  await expect(page).toHaveTitle('JSON 格式化 - IT Tools');

  await page.locator('.c-select-input').getByText('简体中文', { exact: true }).click();
  await page.getByText('English', { exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
