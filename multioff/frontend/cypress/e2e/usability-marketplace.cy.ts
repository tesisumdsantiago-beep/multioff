describe("Pruebas de usabilidad - Marketplace", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  beforeEach(() => {
    // Asegurar sesión limpia
    cy.clearCookies();
    cy.clearLocalStorage();

    // Login antes de cada prueba
    cy.visit("http://localhost:5173/login");

    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();

    // Confirmar sesión activa
    cy.url().should("not.include", "/login");
  });

  it("Debe mostrar el catálogo de cuentas de forma clara al usuario autenticado", () => {
    cy.visit("http://localhost:5173/marketplace");

    // Vista cargada correctamente
    cy.url().should("include", "/marketplace");

    // Contenido visible
    cy.get("body").should("be.visible");

    // Existencia de cuentas o estado visible
    cy.contains(/cuenta|disponible|marketplace/i)
      .should("exist");
  });

  it("Debe permitir navegar por el catálogo sin errores visuales", () => {
    cy.visit("http://localhost:5173/marketplace");

    // Simular navegación del usuario
    cy.scrollTo("bottom");
    cy.scrollTo("top");

    // La vista sigue estable
    cy.get("body").should("be.visible");
  });

});
