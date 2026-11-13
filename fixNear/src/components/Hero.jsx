function Hero() {
  return (
    <section className="px-6 py-20 text-center">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
          Your Nearby Experts, Just a Click Away.
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Find a service. Choose your expert. Book with confidence
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#book"
            className="rounded bg-blue-600 px-6 py-3 font-semibold text-white"
          >
            Book a service
          </a>
          <a
            href="#technician"
            className="rounded border border-blue-600 px-6 py-3 font-semibold text-blue-600"
          >
            Join as a technician
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero