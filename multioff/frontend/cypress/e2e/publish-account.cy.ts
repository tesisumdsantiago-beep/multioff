describe("Prueba de integración - Flujo de publicación de cuenta", () => {

  const loginEmail = "test@multioff.com";
  const loginPassword = "Test123";

  before(() => {
    cy.intercept("POST", "**/auth/login").as("login");

    cy.visit("http://localhost:5173/login");

    // Login
    cy.get("input").eq(0).type(loginEmail);
    cy.get("input").eq(1).type(loginPassword);
    cy.get('button[type="submit"]').click();

    cy.wait("@login")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

  it("Debe permitir publicar una cuenta completando el formulario y enviándolo correctamente", () => {

    // ===============================
    // 1. IR A PUBLICAR
    // ===============================
    cy.contains("Publicar").click();
    cy.get("form").should("exist");

    // ===============================
    // 2. FORMULARIO PRINCIPAL
    // ===============================
    cy.get("form").within(() => {

      // Capturar solo inputs editables (excluye radios)
      cy.get('input:not([type="radio"])').as("inputs");

      // 0 - Título
      cy.get("@inputs")
        .eq(0)
        .type("Cuenta Bloodborne Cypress");

      // Plataforma
      cy.get("select").eq(0).select("PlayStation");

      // Consola
      cy.get("select").eq(1).select("PS4");

      // 1 - Juego (autocomplete)
      cy.get("@inputs")
        .eq(1)
        .type("bloodborne");
    });

    // Seleccionar juego desde el GameSelector
    cy.contains("Bloodborne")
      .should("be.visible")
      .click();

    // ===============================
    // 3. PLAN
    // ===============================
    cy.get("form").within(() => {
      cy.get("select").eq(2).select("30 días — $12");
    });

    // ===============================
    // 4. MÉTODO DE CONTACTO
    // ===============================
    cy.contains("Email").click();

    cy.get("form").within(() => {
      cy.get('input:not([type="radio"])').as("inputs");

      // 2 - Correo
      cy.get("@inputs")
        .eq(2)
        .type("test@multioff.com");

      // 3 - Contraseña
      cy.get("@inputs")
        .eq(3)
        .type("PasswordPrivada123");
    });

    // ===============================
    // 5. ENVIAR FORMULARIO (CLAVE)
    // ===============================
    // NO usar click() → usar submit()
    cy.get("form").submit();

    // ===============================
    // 6. CONFIRMAR MODAL
    // ===============================
    cy.intercept("POST", "**/accounts").as("publishAccount");

    cy.contains("Aceptar y publicar", { timeout: 10000 })
      .should("be.visible")
      .click();

    // ===============================
    // 7. VALIDAR BACKEND
    // ===============================
    cy.wait("@publishAccount")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

});
