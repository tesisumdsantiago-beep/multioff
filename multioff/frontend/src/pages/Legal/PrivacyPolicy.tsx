export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold text-[#5B6CFF]">
            Política de Privacidad
          </h1>
          <p className="text-gray-400 text-sm">
            Última actualización: {new Date().toLocaleDateString("es-CO")}
          </p>
        </header>

        {/* INTRODUCCIÓN */}
        <section className="space-y-4 text-gray-300">
          <p>
            En <strong>Multioff</strong>, la protección de los datos personales de
            nuestros usuarios es una prioridad fundamental. La presente
            Política de Privacidad describe de manera clara y transparente cómo
            se recopila, utiliza, almacena y protege la información personal
            proporcionada por los usuarios al utilizar la plataforma.
          </p>

          <p>
            Al registrarse o hacer uso de los servicios ofrecidos por Multioff,
            el usuario acepta expresamente las prácticas descritas en este
            documento.
          </p>
        </section>

        {/* INFORMACIÓN RECOPILADA */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Información recopilada</h2>
          <p className="text-gray-300">
            Multioff recopila únicamente la información necesaria para el
            correcto funcionamiento de la plataforma, incluyendo, pero no
            limitándose a:
          </p>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>Nombre de usuario.</li>
            <li>Dirección de correo electrónico.</li>
            <li>Credenciales de autenticación cifradas.</li>
            <li>Información relacionada con transacciones y suscripciones.</li>
          </ul>
        </section>

        {/* USO DE LA INFORMACIÓN */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Uso de la información</h2>
          <p className="text-gray-300">
            La información recopilada se utiliza exclusivamente para:
          </p>
          <ul className="list-disc pl-6 text-gray-300 space-y-2">
            <li>Gestionar el acceso y autenticación de los usuarios.</li>
            <li>Procesar transacciones y suscripciones.</li>
            <li>Garantizar la seguridad y prevención de fraudes.</li>
            <li>Mejorar la experiencia de uso de la plataforma.</li>
          </ul>
        </section>

        {/* PROTECCIÓN DE DATOS */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            3. Protección y seguridad de los datos
          </h2>
          <p className="text-gray-300">
            Multioff implementa medidas técnicas y organizativas razonables para
            proteger la información personal contra accesos no autorizados,
            pérdida, alteración o divulgación indebida.
          </p>
        </section>

        {/* COMPARTICIÓN */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            4. Compartición de la información
          </h2>
          <p className="text-gray-300">
            Multioff no vende, alquila ni comparte información personal con
            terceros, salvo cuando sea estrictamente necesario para el
            cumplimiento de obligaciones legales o para la correcta prestación
            del servicio.
          </p>
        </section>

        {/* DERECHOS */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Derechos del usuario</h2>
          <p className="text-gray-300">
            El usuario tiene derecho a acceder, modificar o solicitar la
            eliminación de su información personal, conforme a la legislación
            aplicable.
          </p>
        </section>

        {/* MODIFICACIONES */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">
            6. Modificaciones de la política
          </h2>
          <p className="text-gray-300">
            Multioff se reserva el derecho de modificar la presente Política de
            Privacidad en cualquier momento. Las modificaciones serán publicadas
            en esta misma sección.
          </p>
        </section>

        {/* CONTACTO */}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">7. Contacto</h2>
          <p className="text-gray-300">
            Para consultas relacionadas con la privacidad o el tratamiento de
            datos personales, el usuario puede comunicarse a través de los
            canales oficiales de Multioff.
          </p>
        </section>
      </div>
    </div>
  );
}
