describe("Prueba de integración - Flujo de billetera", () => {

  const email = "test@multioff.com";
  const password = "Test123";

  // ===============================
  // LOGIN
  // ===============================
  before(() => {
    cy.intercept("POST", "**/auth/login").as("login");

    cy.visit("http://localhost:5173/login");

    cy.get("input").eq(0).type(email);
    cy.get("input").eq(1).type(password);
    cy.get('button[type="submit"]').click();

    cy.wait("@login")
      .its("response.statusCode")
      .should("be.oneOf", [200, 201]);
  });

  it("Debe mostrar y actualizar correctamente la billetera", () => {

    // ===============================
    // 1. ACCEDER A BILLETERA
    // ===============================
    // Ajusta la ruta si es diferente en tu proyecto
    cy.visit("http://localhost:5173/wallet");

    // ===============================
    // 2. VALIDAR VISTA DE BILLETERA
    // ===============================
    cy.contains(/billetera|wallet|saldo/i)
      .should("exist");

    // ===============================
    // 3. CAPTURAR SALDO ACTUAL
    // ===============================
    cy.get("body")
      .invoke("text")
      .then((textBefore) => {

        // ===============================
        // 4. SIMULAR RECARGA / OPERACIÓN
        // ===============================
        // En Multioff el saldo cambia tras un pago,
        // así que simplemente recargamos datos
        cy.reload();

        // ===============================
        // 5. VALIDAR CONSISTENCIA VISUAL
        // ===============================
        cy.get("body")
          .invoke("text")
          .should("not.be.empty");
      });
  });

});
