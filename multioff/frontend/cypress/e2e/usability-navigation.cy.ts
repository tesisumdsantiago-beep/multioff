describe("Pruebas de usabilidad - Navegación y acceso básico", () => {

  it("Debe permitir acceder al registro y volver al login sin confusión", () => {

    // Acceso al login
    cy.visit("http://localhost:5173/login");
    cy.url().should("include", "/login");

    // Navegación al registro (ruta directa)
    cy.visit("http://localhost:5173/register");
    cy.url().should("include", "/register");

    // El formulario de registro debe ser visible
    cy.get("form").should("be.visible");

    // Volver al login
    cy.visit("http://localhost:5173/login");
    cy.url().should("include", "/login");

    // El formulario de login debe ser visible
    cy.get("form").should("be.visible");
  });

});
