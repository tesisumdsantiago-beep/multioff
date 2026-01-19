export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-[#5B6CFF]">
          Política de Privacidad
        </h1>

        <p className="text-gray-300 text-sm">
          Última actualización: {new Date().toLocaleDateString("es-CO")}
        </p>

        <section className="space-y-4 text-gray-300">
          <p>
            En <strong>Multioff</strong> respetamos y protegemos la privacidad de
            nuestros usuarios. Esta política describe cómo se recopila, utiliza
            y protege la información personal.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. Información recopilada</h2>
          <p className="text-gray-300">
            Se recopila información como nombre de usuario, correo electrónico y
            datos necesarios para el funcionamiento de la plataforma.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Uso de la información</h2>
          <p className="text-gray-300">
            La información se utiliza únicamente para la correcta prestación del
            servicio y nunca será compartida sin consentimiento.
          </p>
        </section>
      </div>
    </div>
  );
}
