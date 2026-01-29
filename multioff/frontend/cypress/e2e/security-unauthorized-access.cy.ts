describe("Pruebas de seguridad - Acceso no autorizado a rutas protegidas", () => {

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("Debe permitir ver el Marketplace sin sesión, pero sin acciones privadas", () => {
    cy.visit("http://localhost:5173/marketplace");

    // El usuario puede ver el catálogo
    cy.url().should("include", "/marketplace");

    // Pero NO puede suscribirse
    cy.contains("Suscribirme").should("not.exist");
  });

  it("No debe permitir acceder al formulario de Publicar cuenta sin sesión", () => {
    cy.visit("http://localhost:5173/publish-account");

    // El formulario NO debe estar disponible
    cy.contains("Publicar cuenta").should("not.exist");
  });

  it("No debe permitir ver Suscripciones sin sesión", () => {
    cy.visit("http://localhost:5173/my-account?tab=subscriptions");

    cy.contains(/suscripción|suscripciones/i)
      .should("not.exist");
  });

  it("No debe permitir ver la Billetera sin sesión", () => {
    cy.visit("http://localhost:5173/wallet");

    cy.contains(/billetera|saldo/i)
      .should("not.exist");
  });

});
