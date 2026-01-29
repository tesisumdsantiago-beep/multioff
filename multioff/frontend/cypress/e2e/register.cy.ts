describe("Prueba de integración - Registro de usuario", () => {

  it("Debe permitir registrar un nuevo usuario correctamente", () => {
    cy.intercept("POST", "**/auth/register").as("registerRequest");

    cy.visit("http://localhost:5173/register");

    const uniqueId = Date.now();
    const username = `testuser${uniqueId}`;
    const email = `test${uniqueId}@multioff.com`;
    const password = "Test123";

    cy.get('input[name="username"]').should("exist").type(username);
    cy.get('input[name="email"]').should("exist").type(email);
    cy.get('input[name="password"]').should("exist").type(password);
    cy.get('input[name="confirmPassword"]').should("exist").type(password);

    cy.get('input[type="checkbox"]').check({ force: true });

    cy.get('button[type="submit"]').click();

    cy.wait("@registerRequest")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

});
