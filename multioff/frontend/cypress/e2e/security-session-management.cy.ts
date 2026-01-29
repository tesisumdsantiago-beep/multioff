describe("Pruebas de seguridad - Manejo de sesión", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("Debe crear una sesión válida tras el inicio de sesión", () => {
    cy.visit("http://localhost:5173/login");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();

    // Verificar que ya no está en login
    cy.url().should("not.include", "/login");

    // Verificar que se puede acceder al marketplace autenticado
    cy.visit("http://localhost:5173/marketplace");
    cy.contains(/marketplace|cuentas/i).should("exist");
  });

  it("Debe bloquear el acceso tras eliminar la sesión", () => {
    // Simular usuario autenticado
    cy.visit("http://localhost:5173/login");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();

    cy.url().should("not.include", "/login");

    // Eliminar sesión manualmente (logout lógico)
    cy.clearCookies();
    cy.clearLocalStorage();

    // Intentar acceder a ruta protegida
    cy.visit("http://localhost:5173/my-account?tab=subscriptions");

    // No debe mostrar contenido protegido
    cy.contains(/suscripción|suscripciones/i)
      .should("not.exist");
  });

});
