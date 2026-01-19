import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="
        relative overflow-hidden rounded-3xl mb-10
        min-h-[340px] md:min-h-[460px]
      "
      style={{
        backgroundImage: `
          linear-gradient(
            to bottom,
            #13112e,
            transparent 24%,
            transparent 68%,
            #13112e 83%
          ),
          radial-gradient(
            circle farthest-corner at 50% 50%,
            #13112eb0,
            #13112e
          ),
          url("https://cdn.prod.website-files.com/694b5ed14322c8a17013d24e/694b5ed24322c8a17013d2e0_maxresdefault.jpg")
        `,
        backgroundSize: "auto, auto, cover",
        backgroundPosition: "0 0, 0 0, 60%",
        backgroundRepeat: "repeat, repeat, no-repeat",
      }}
    >
      <div
        className="
          relative
          px-5 py-12
          md:px-10 md:py-20
          grid grid-cols-1 md:grid-cols-2
          gap-8 md:gap-12
          text-white
        "
      >
        {/* TEXTO */}
        <div>
          <p className="text-blue-400 text-sm mb-3 tracking-wide">
            Bienvenido a Multioff
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            Descubre cuentas digitales <br className="hidden sm:block" />
            listas para usar
          </h1>

          <p className="text-gray-300 max-w-md mb-6 text-sm md:text-base">
            Explora y suscríbete a cuentas compartidas de forma segura
            desde un solo lugar.
          </p>

          <Link
            to="/marketplace"
            className="
              inline-flex items-center justify-center
              w-full sm:w-auto
              gap-3 px-6 py-3
              rounded-xl
              bg-[#4e5fff] hover:bg-[#3b4cff]
            "
          >
            Explorar cuentas →
          </Link>
        </div>

        {/* IMAGEN */}
        <div className="hidden md:flex justify-center">
          <img
            src="https://cdn.prod.website-files.com/694b5ed14322c8a17013d24e/694b5ed24322c8a17013d2e8_Games%20Header%20(1).png"
            className="max-w-lg drop-shadow-[0_50px_100px_rgba(0,0,0,0.85)]"
            alt="Personajes"
          />
        </div>
      </div>
    </section>
  );
}
