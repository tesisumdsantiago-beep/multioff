describe("Prueba de integración - Flujo real de suscripción y pago", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  before(() => {
    cy.intercept("POST", "**/auth/login").as("login");

    cy.visit("http://localhost:5173/login");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);

    cy.get('button[type="submit"]')
      .click({ force: true });

    cy.wait("@login")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

  it("Debe reflejar la suscripción luego del pago", () => {

    // ===============================
    // MARKETPLACE
    // ===============================
    cy.intercept("GET", "**/accounts/**").as("getAccounts");

    cy.visit("http://localhost:5173/marketplace");
    cy.wait("@getAccounts");

    // ===============================
    // SUSCRIBIRSE
    // ===============================
    cy.contains("Suscribirme")
      .first()
      .click({ force: true });

    cy.contains("Confirmar suscripción")
      .should("exist");

    // ===============================
    // MÉTODO DE PAGO
    // ===============================
    cy.contains("+ Agregar nuevo método")
      .click({ force: true });

    cy.contains("PayPal")
      .click({ force: true });

    cy.get('input[type="email"]')
      .type("test-paypal@multioff.com", { force: true });

    cy.contains("Guardar método")
      .click({ force: true });

    cy.contains("PAYPAL")
      .last()
      .click({ force: true });

    cy.get('input[type="checkbox"]')
      .check({ force: true });

    // ===============================
    // PAGAR
    // ===============================
    cy.contains("Pagar")
      .click({ force: true });

    // ===============================
    // ESPERAR FIN DEL PROCESO
    // ===============================
    cy.contains("Procesando pago...", { timeout: 20000 })
      .should("not.exist");

    // ===============================
    // 🔥 PASO CLAVE: RECARGAR
    // ===============================
    cy.reload();
    cy.wait("@getAccounts");

    // ===============================
    // VALIDACIÓN REAL
    // ===============================
    cy.contains("Disponible").should("not.exist");
  });

});
