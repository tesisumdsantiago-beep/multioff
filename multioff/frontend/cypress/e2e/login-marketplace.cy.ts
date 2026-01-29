describe("Prueba de integración - Login y acceso al Marketplace", () => {

  it("Debe permitir que un usuario autenticado acceda al marketplace", () => {
    // Interceptar login
    cy.intercept("POST", "**/auth/login").as("loginRequest");

    // Ir al login
    cy.visit("http://localhost:5173/login");

    // Credenciales válidas (usuario existente)
    cy.get('input[name="email"]').type("test@multioff.com");
    cy.get('input[name="password"]').type("Test123");
    cy.get('button[type="submit"]').click();

    // Validar login exitoso
    cy.wait("@loginRequest")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);

    // Interceptar carga del marketplace
    cy.intercept("GET", "**/accounts/**").as("getAccounts");

    // Acceder al marketplace
    cy.visit("http://localhost:5173/marketplace");

    // Validar comunicación con backend
    cy.wait("@getAccounts");

    // Validar que la vista del marketplace cargó
    cy.url().should("include", "/marketplace");
    cy.get("body").should("exist");
  });

});
