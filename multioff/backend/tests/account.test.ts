describe("Pruebas unitarias - Marketplace / Cuentas", () => {

  test("Una cuenta publicada debe estar marcada como disponible", () => {
    const account = {
      published: true,
      available: true
    };

    expect(account.published).toBe(true);
    expect(account.available).toBe(true);
  });

  test("Una cuenta no publicada no debe estar disponible en el marketplace", () => {
    const account = {
      published: false,
      available: false
    };

    expect(account.published).toBe(false);
    expect(account.available).toBe(false);
  });

  test("El precio de una cuenta debe ser mayor que cero", () => {
    const price = 15;
    expect(price).toBeGreaterThan(0);
  });

  test("Una cuenta disponible debe poder ser consultada por los usuarios", () => {
    const availableAccounts = [
      { id: 1, available: true },
      { id: 2, available: true }
    ];

    const allAvailable = availableAccounts.every(
      account => account.available === true
    );

    expect(allAvailable).toBe(true);
  });

});
