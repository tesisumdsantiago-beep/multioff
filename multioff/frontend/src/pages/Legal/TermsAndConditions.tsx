export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-[#5B6CFF]">
          Términos y Condiciones de Uso
        </h1>

        <p className="text-gray-300 text-sm">
          Última actualización: {new Date().toLocaleDateString("es-CO")}
        </p>

        {/* INTRO */}
        <section className="space-y-4 text-gray-300">
          <p>
            Bienvenido a <strong>Multioff</strong>. Al registrarte y utilizar
            esta plataforma, aceptas expresamente los presentes Términos y
            Condiciones. Si no estás de acuerdo con alguno de ellos, debes
            abstenerte de utilizar el servicio.
          </p>

          <p>
            Multioff es una plataforma digital que facilita la suscripción
            temporal a cuentas digitales de videojuegos publicadas por terceros.
          </p>
        </section>

        {/* DEFINICIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Definiciones</h2>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>
              <strong>Plataforma:</strong> Sitio web Multioff y sus servicios.
            </li>
            <li>
              <strong>Usuario:</strong> Persona registrada que utiliza la
              plataforma.
            </li>
            <li>
              <strong>Cuenta digital:</strong> Cuenta de videojuego ofrecida por
              un usuario vendedor.
            </li>
            <li>
              <strong>Suscripción:</strong> Acceso temporal a una cuenta digital.
            </li>
          </ul>
        </section>

        {/* USO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Uso de la plataforma</h2>
          <p className="text-gray-300">
            El usuario se compromete a utilizar Multioff de forma lícita,
            respetando la legislación vigente y los derechos de terceros.
          </p>

          <p className="text-gray-300">
            Está prohibido el uso de la plataforma para actividades fraudulentas,
            suplantación de identidad, reventa no autorizada o cualquier acción
            que comprometa la integridad del servicio.
          </p>
        </section>

        {/* DISPONIBILIDAD */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            3. Disponibilidad de las cuentas
          </h2>
          <p className="text-gray-300">
            Multioff <strong>no garantiza</strong> la disponibilidad permanente
            de las cuentas digitales, ya que estas dependen de terceros y de
            plataformas externas.
          </p>
        </section>

        {/* PAGOS */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Pagos y billetera</h2>
          <p className="text-gray-300">
            Los pagos realizados en la plataforma se gestionan mediante un
            sistema de billetera interna y escrow (dinero retenido).
          </p>

          <p className="text-gray-300">
            Una vez confirmada la suscripción por el comprador, el dinero será
            liberado al vendedor. En caso de disputa, el dinero quedará retenido
            hasta resolución.
          </p>
        </section>

        {/* CANCELACIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            5. Cancelaciones y disputas
          </h2>
          <p className="text-gray-300">
            El usuario puede cancelar una suscripción bajo las condiciones
            establecidas en la plataforma. Los reembolsos no están garantizados
            y dependerán del estado de la suscripción y del escrow.
          </p>
        </section>

        {/* RESPONSABILIDAD */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            6. Limitación de responsabilidad
          </h2>
          <p className="text-gray-300">
            Multioff actúa como intermediario y no es responsable por
            suspensiones, bloqueos o pérdidas de cuentas digitales causadas por
            plataformas externas.
          </p>
        </section>

        {/* SANCIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Sanciones</h2>
          <p className="text-gray-300">
            Multioff se reserva el derecho de suspender o cancelar cuentas de
            usuarios que incumplan estos términos, sin derecho a reembolso.
          </p>
        </section>

        {/* MODIFICACIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            8. Modificaciones de los términos
          </h2>
          <p className="text-gray-300">
            Multioff podrá modificar estos términos en cualquier momento. El uso
            continuado de la plataforma implica la aceptación de los cambios.
          </p>
        </section>

        {/* CONTACTO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Contacto</h2>
          <p className="text-gray-300">
            Para cualquier duda legal o soporte, puedes contactarnos a través de
            los canales oficiales de la plataforma.
          </p>
        </section>
      </div>
    </div>
  );
}
