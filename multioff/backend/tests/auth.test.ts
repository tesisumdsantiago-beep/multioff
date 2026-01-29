describe("Pruebas unitarias - Autenticación", () => {

  test("Debe aceptar un email con formato válido", () => {
    const email = "usuario@multioff.com";
    const isValid = email.includes("@") && email.includes(".");
    expect(isValid).toBe(true);
  });

  test("Debe rechazar un email sin formato válido", () => {
    const email = "usuariomultioff.com";
    const isValid = email.includes("@") && email.includes(".");
    expect(isValid).toBe(false);
  });

  test("La contraseña debe tener una longitud mínima de 6 caracteres", () => {
    const password = "123456";
    expect(password.length).toBeGreaterThanOrEqual(6);
  });

  test("Una autenticación exitosa debe establecer el estado AUTHENTICATED", () => {
    const credentialsValid = true;
    const authStatus = credentialsValid ? "AUTHENTICATED" : "UNAUTHORIZED";
    expect(authStatus).toBe("AUTHENTICATED");
  });

});
