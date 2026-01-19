export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold text-[#5B6CFF]">
            Términos y Condiciones de Uso
          </h1>
          <p className="text-gray-400 text-sm">
            Última actualización: {new Date().toLocaleDateString("es-CO")}
          </p>
        </header>

        {/* INTRODUCCIÓN */}
        <section className="space-y-4 text-gray-300">
          <p>
            Bienvenido a <strong>Multioff</strong>. El acceso, registro y uso de
            esta plataforma implica la aceptación plena y sin reservas de los
            presentes Términos y Condiciones.
          </p>
          <p>
            Si el usuario no está de acuerdo con alguna de las disposiciones
            aquí establecidas, deberá abstenerse de utilizar la plataforma.
          </p>
        </section>

        {/* DEFINICIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Definiciones</h2>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>
              <strong>Plataforma:</strong> Sitio web Multioff y sus servicios
              asociados.
            </li>
            <li>
              <strong>Usuario:</strong> Persona que se registra y utiliza la
              plataforma.
            </li>
            <li>
              <strong>Cuenta digital:</strong> Cuenta de videojuego ofrecida por
              un usuario vendedor.
            </li>
            <li>
              <strong>Suscripción:</strong> Acceso temporal a una cuenta digital
              bajo condiciones específicas.
            </li>
          </ul>
        </section>

        {/* OBJETO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Objeto del servicio</h2>
          <p className="text-gray-300">
            Multioff actúa como una plataforma intermediaria que facilita la
            publicación, suscripción y gestión de cuentas digitales de
            videojuegos entre usuarios.
          </p>
        </section>

        {/* USO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">3. Uso de la plataforma</h2>
          <p className="text-gray-300">
            El usuario se compromete a utilizar la plataforma de forma lícita,
            ética y conforme a la legislación vigente, absteniéndose de realizar
            actividades fraudulentas o que perjudiquen a terceros.
          </p>
        </section>

        {/* DISPONIBILIDAD */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            4. Disponibilidad y responsabilidad
          </h2>
          <p className="text-gray-300">
            Multioff no garantiza la disponibilidad permanente de las cuentas
            digitales, ya que estas dependen de terceros y plataformas externas.
          </p>
        </section>

        {/* PAGOS */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Pagos y billetera</h2>
          <p className="text-gray-300">
            Las transacciones se gestionan mediante un sistema de billetera
            interna y escrow, donde los fondos permanecen retenidos hasta la
            confirmación del servicio.
          </p>
        </section>

        {/* CANCELACIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            6. Cancelaciones y disputas
          </h2>
          <p className="text-gray-300">
            Las cancelaciones y disputas se resolverán conforme a las políticas
            internas de la plataforma y al estado de la suscripción.
          </p>
        </section>

        {/* SANCIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Sanciones</h2>
          <p className="text-gray-300">
            Multioff se reserva el derecho de suspender o cancelar cuentas que
            incumplan estos términos, sin derecho a compensación.
          </p>
        </section>

        {/* MODIFICACIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            8. Modificaciones de los términos
          </h2>
          <p className="text-gray-300">
            Multioff podrá modificar estos Términos y Condiciones en cualquier
            momento. El uso continuado de la plataforma implica su aceptación.
          </p>
        </section>

        {/* CONTACTO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">9. Contacto</h2>
          <p className="text-gray-300">
            Para cualquier consulta relacionada con estos términos, el usuario
            puede comunicarse a través de los canales oficiales de Multioff.
          </p>
        </section>
      </div>
    </div>
  );
}
