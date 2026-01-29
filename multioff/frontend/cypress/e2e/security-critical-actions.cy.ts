describe("Pruebas de seguridad - Bloqueo de acciones críticas sin autenticación", () => {

  beforeEach(() => {
    // Garantizar que NO haya sesión
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("No debe permitir iniciar el flujo de suscripción sin sesión", () => {
    cy.visit("http://localhost:5173/marketplace");

    // El botón de acción crítica no debe existir
    cy.contains("Suscribirme").should("not.exist");
  });

  it("No debe permitir iniciar el flujo de publicación de cuenta sin sesión", () => {
    cy.visit("http://localhost:5173/publish-account");

    // No debe existir el botón de acción
    cy.contains("Publicar cuenta").should("not.exist");
  });

  it("No debe permitir confirmar suscripción ni pago sin sesión", () => {
    cy.visit("http://localhost:5173/marketplace");

    // No deben existir botones de confirmación de pago o suscripción
    cy.contains(/confirmar suscripción|pagar/i)
      .should("not.exist");
  });

});
