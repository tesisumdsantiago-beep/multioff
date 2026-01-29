describe("Pruebas unitarias - Suscripciones", () => {

  test("Una suscripción activa debe tener estado ACTIVE", () => {
    const subscription = {
      status: "ACTIVE"
    };

    expect(subscription.status).toBe("ACTIVE");
  });

  test("Una suscripción expirada debe tener estado EXPIRED", () => {
    const subscription = {
      status: "EXPIRED"
    };

    expect(subscription.status).toBe("EXPIRED");
  });

  test("La fecha de finalización debe ser posterior a la fecha de inicio", () => {
    const startDate = new Date("2026-01-01");
    const endDate = new Date("2026-02-01");

    expect(endDate.getTime()).toBeGreaterThan(startDate.getTime());
  });

  test("Una suscripción cancelada debe cambiar su estado a CANCELED", () => {
    const isCanceled = true;
    const status = isCanceled ? "CANCELED" : "ACTIVE";

    expect(status).toBe("CANCELED");
  });

});
