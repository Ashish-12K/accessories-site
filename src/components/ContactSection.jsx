export default function ContactSection() {
  return (
    <section className="bg-white py-8 md:py-10 px-6 border-b border-gray-200">

      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-light tracking-wide text-gray-800 mb-3">
            Get in Touch
          </h2>

          <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
            Have questions about our accessories? Leave your details and we’ll reach out shortly.
          </p>
        </div>

        {/* Form */}
        <form className="grid md:grid-cols-2 gap-6 text-sm text-gray-700">

          <input
            type="text"
            placeholder="First Name *"
            className="border-b border-gray-300 focus:outline-none pb-2"
          />

          <input
            type="text"
            placeholder="Last Name *"
            className="border-b border-gray-300 focus:outline-none pb-2"
          />

          <input
            type="email"
            placeholder="Email *"
            className="border-b border-gray-300 focus:outline-none pb-2"
          />

          <input
            type="text"
            placeholder="Phone *"
            className="border-b border-gray-300 focus:outline-none pb-2"
          />

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-black text-white py-3 tracking-widest text-xs hover:opacity-90 transition"
            >
              SUBMIT
            </button>
          </div>

        </form>

      </div>

    </section>
  );
}