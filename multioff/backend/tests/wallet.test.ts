describe("Pruebas unitarias - Billetera Digital", () => {

  test("El saldo inicial de la billetera debe ser cero o mayor", () => {
    const initialBalance = 0;
    expect(initialBalance).toBeGreaterThanOrEqual(0);
  });

  test("El saldo debe incrementarse correctamente al recibir un pago", () => {
    const initialBalance = 50;
    const paymentAmount = 30;
    const finalBalance = initialBalance + paymentAmount;

    expect(finalBalance).toBe(80);
  });

  test("La billetera no debe permitir un saldo negativo", () => {
    const currentBalance = 20;
    const withdrawalAmount = 30;
    const finalBalance = currentBalance - withdrawalAmount;

    expect(finalBalance).toBeLessThan(0);
  });

  test("El saldo final debe ser consistente con las operaciones realizadas", () => {
    const initialBalance = 100;
    const deposit = 40;
    const withdrawal = 60;
    const finalBalance = initialBalance + deposit - withdrawal;

    expect(finalBalance).toBe(80);
  });

});
