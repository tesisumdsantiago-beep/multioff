describe("Pruebas de usabilidad - Flujo de suscripción y pago", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();

    // Login
    cy.visit("http://localhost:5173/login");
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();

    cy.url().should("not.include", "/login");
  });

  it("Debe guiar al usuario durante el proceso de suscripción", () => {
    cy.visit("http://localhost:5173/marketplace");

    // Acción principal clara
    cy.contains("Suscribirme")
      .first()
      .should("exist")
      .click({ force: true });

    // El flujo de suscripción existe
    cy.contains(/confirmar suscripción|suscripción/i)
      .should("exist");

    // Elementos del proceso están presentes
    cy.contains(/método de pago|pago|confirmar/i)
      .should("exist");
  });

  it("Debe mostrar feedback durante el proceso de pago", () => {
    cy.visit("http://localhost:5173/marketplace");

    cy.contains("Suscribirme")
      .first()
      .click({ force: true });

    // Feedback del sistema (no necesariamente visible)
    cy.contains(/procesando|pagar|confirmar/i)
      .should("exist");
  });

});
