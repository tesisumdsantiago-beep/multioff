import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="relative overflow-hidden">
      {/* Fondo con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0e14] via-[#0f1430] to-[#1a1f3c]" />

      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-4
          py-16
          sm:px-6
          sm:py-20
          md:px-6
          md:py-24
          grid
          grid-cols-1
          md:grid-cols-2
          gap-12
          items-center
        "
      >
        {/* TEXTO */}
        <div>
          <p className="text-sm text-blue-400 mb-3">
            Discover Accounts You Will Love
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Subscribe to Accounts <br className="hidden sm:block" />
            That You Enjoy
          </h1>

          <p className="text-gray-400 max-w-md mb-8 text-base">
            Multioff lets you access digital accounts safely and easily
            through a trusted marketplace.
          </p>

          <Link
            to="/marketplace"
            className="
              inline-flex
              items-center
              justify-center
              gap-2
              w-full
              sm:w-auto
              px-6
              py-3
              rounded-xl
              bg-[#4e5fff]
              hover:bg-[#3b4cff]
              transition
            "
          >
            Start Exploring →
          </Link>
        </div>

        {/* IMAGEN / MOCKUP */}
        <div className="relative hidden md:flex justify-center">
          <img
            src="/hero.png"
            alt="Gaming characters"
            className="max-w-md drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
