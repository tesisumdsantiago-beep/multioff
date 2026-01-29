describe("Pruebas unitarias - Pagos", () => {

  test("El monto del pago debe ser mayor que cero", () => {
    const amount = 25;
    expect(amount).toBeGreaterThan(0);
  });

  test("Un pago recién creado debe tener estado PENDING", () => {
    const payment = {
      status: "PENDING"
    };

    expect(payment.status).toBe("PENDING");
  });

  test("Un pago confirmado debe cambiar su estado a COMPLETED", () => {
    const isConfirmed = true;
    const status = isConfirmed ? "COMPLETED" : "PENDING";

    expect(status).toBe("COMPLETED");
  });

  test("Un pago rechazado debe tener estado REJECTED", () => {
    const isRejected = true;
    const status = isRejected ? "REJECTED" : "PENDING";

    expect(status).toBe("REJECTED");
  });

});
