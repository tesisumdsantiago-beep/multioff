describe("Pruebas de seguridad - Protección de API (indirecta)", () => {

  beforeEach(() => {
    // Asegurar ausencia total de sesión
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("No debe permitir ejecutar el flujo de suscripción sin token de sesión", () => {
    cy.visit("http://localhost:5173/marketplace");

    // El frontend NO debe exponer la acción crítica
    cy.contains("Suscribirme")
      .should("not.exist");
  });

  it("No debe permitir ejecutar el flujo de publicación sin token de sesión", () => {
    cy.visit("http://localhost:5173/publish-account");

    // El formulario o botón crítico no debe estar disponible
    cy.contains("Publicar cuenta")
      .should("not.exist");
  });

  it("Debe rechazar indirectamente solicitudes protegidas sin autenticación", () => {
    // Forzar navegación directa a una sección que consume API protegida
    cy.visit("http://localhost:5173/my-account?tab=subscriptions");

    // No debe renderizar información sensible
    cy.contains(/suscripción|suscripciones/i)
      .should("not.exist");
  });

});
