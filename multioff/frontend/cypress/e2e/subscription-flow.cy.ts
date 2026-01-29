describe("Prueba de integración - Flujo de suscripción", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  // ===============================
  // LOGIN
  // ===============================
  before(() => {
    cy.intercept("POST", "**/auth/login").as("login");

    cy.visit("http://localhost:5173/login");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click({ force: true });

    cy.wait("@login")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

  it("Debe completar el flujo de suscripción y reflejar el cambio de estado en la UI", () => {

    // ===============================
    // 1. SELECCIÓN DE UNA CUENTA
    // ===============================
    cy.visit("http://localhost:5173/marketplace");

    cy.contains("Suscribirme")
      .first()
      .as("subscribeButton")
      .click({ force: true });

    cy.contains("Confirmar suscripción")
      .should("exist");

    // ===============================
    // 2. ACCIÓN DE SUSCRIBIRSE
    // (flujo real del usuario)
    // ===============================
    cy.contains("+ Agregar nuevo método").click({ force: true });
    cy.contains("PayPal").click({ force: true });

    cy.get('input[type="email"]')
      .type("test-paypal@multioff.com", { force: true });

    cy.contains("Guardar método").click({ force: true });

    cy.contains("PAYPAL").last().click({ force: true });
    cy.get('input[type="checkbox"]').check({ force: true });

    cy.contains("Pagar").click({ force: true });

    // ===============================
    // 3. RESPUESTA DEL BACKEND
    // (evidenciada por persistencia)
    // ===============================
    cy.contains("Procesando pago...", { timeout: 20000 })
      .should("not.exist");

    // ===============================
    // 4. ACTUALIZACIÓN DEL ESTADO EN LA UI
    // ===============================
    cy.reload();

    // Ya no se puede volver a suscribir
    cy.contains("Suscribirme").should("not.exist");

    // La cuenta ya no aparece como disponible
    cy.contains("Disponible").should("not.exist");
  });

});
