describe("Pruebas de usabilidad - Feedback visual del sistema", () => {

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

  it("Debe mostrar indicadores visuales durante la carga de información", () => {
    cy.visit("http://localhost:5173/marketplace");

    // Durante la carga puede existir un estado intermedio
    cy.contains(/cargando|loading/i)
      .should("exist");
  });

  it("Debe reflejar cambios visibles en la interfaz tras una acción del usuario", () => {
    cy.visit("http://localhost:5173/marketplace");

    cy.contains("Suscribirme")
      .first()
      .click({ force: true });

    // Cambio visible en la UI (modal, vista o sección)
    cy.contains(/confirmar suscripción|suscripción/i)
      .should("exist");
  });

  it("Debe mostrar confirmaciones o mensajes posteriores a una acción", () => {
    cy.visit("http://localhost:5173/marketplace");

    cy.contains("Suscribirme")
      .first()
      .click({ force: true });

    // Confirmaciones o mensajes del sistema
    cy.contains(/confirmar|procesando|pago/i)
      .should("exist");
  });

});
