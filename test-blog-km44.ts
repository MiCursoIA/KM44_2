import { test, expect } from '@playwright/test';

test('pruebas automáticas en km44.com.ar', async ({ page }) => {
  // 1. Ingresar a la URL https://km44.com.ar/
  await page.goto('https://km44.com.ar/');

  // 2. Verificar que se haya accedido a Blog KM44.
  await expect(page).toHaveTitle(/Blog KM44/);

  // 3. En el combo box que dice Todas las categorías hacer click.
  await page.locator('select').click();

  // 4. Seleccionar Novedades.
  await page.locator('select option:has(Novedades)').click();

  // 5. Hacer click en el botón Buscar.
  await page.click('button:has-text("Buscar")');

  // 6. Verificar que se muestre el texto Publicaciones en esta categoría.
  await expect(page).toContainText('Publicaciones en esta categoría');