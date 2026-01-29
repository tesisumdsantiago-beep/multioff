describe("Prueba de integración - Autenticación (Login)", () => {

  it("Debe permitir iniciar sesión con credenciales válidas", () => {
    cy.intercept("POST", "**/auth/login").as("loginRequest");

    cy.visit("http://localhost:5173/login");

    const email = "test2@gmail.com";      
    const password = "Test123";             

    cy.get('input[name="email"]').should("exist").type(email);
    cy.get('input[name="password"]').should("exist").type(password);

    cy.get('button[type="submit"]').click();

    cy.wait("@loginRequest")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);

    cy.url().should("not.include", "/login");
  });

});
