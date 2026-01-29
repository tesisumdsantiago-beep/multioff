describe("Prueba de integración - Marketplace", () => {

  it("Debe permitir acceder al marketplace y realizar la solicitud de cuentas", () => {
    cy.intercept("GET", "**/accounts/**").as("getAccounts");

    cy.visit("http://localhost:5173/marketplace");

    // Verificar que la vista cargó
    cy.url().should("include", "/marketplace");

    // Verificar que el frontend intenta consumir el backend
    cy.wait("@getAccounts");

    // Verificar que la vista del marketplace existe
    cy.get("body").should("exist");
  });

});
