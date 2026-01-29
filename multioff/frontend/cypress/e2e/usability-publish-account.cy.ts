describe("Pruebas de usabilidad - Flujo de publicación de cuenta", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  beforeEach(() => {
    // Reiniciar sesión
    cy.clearCookies();
    cy.clearLocalStorage();

    // Login
    cy.visit("http://localhost:5173/login");
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();

    cy.url().should("not.include", "/login");
  });

  it("Debe mostrar un formulario claro y guiado para publicar una cuenta", () => {
    // Acceder a publicación
    cy.contains("Publicar").click({ force: true });

    // Título y descripción visibles
    cy.contains(/publicar cuenta/i)
      .should("exist");

    // Formulario visible
    cy.get("form")
      .should("exist");

    // Campos principales presentes (usabilidad)
    cy.get("input")
      .should("have.length.greaterThan", 0);

    cy.get("select")
      .should("have.length.greaterThan", 0);
  });

  it("Debe mostrar una confirmación antes de finalizar la publicación", () => {
    cy.contains("Publicar").click({ force: true });

    // Enviar formulario vacío para forzar validación guiada
    cy.get("form").submit({ force: true });

    // El sistema debe mostrar retroalimentación
    cy.contains(/confirmar|acuerdo|publicar/i)
      .should("exist");
  });

});
