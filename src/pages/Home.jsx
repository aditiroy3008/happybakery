import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function Home() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <img
          src="/images/front.jpg"
          alt="Happy Bakery"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#4A2C2A]/90 via-[#4A2C2A]/70 to-black/40"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            🌿 100% Pure Vegetarian
          </span>

          <h1 className="text-6xl md:text-8xl font-bold mt-8 max-w-4xl leading-[1.05]">
            A House of Cake in the heart of Munger.
          </h1>

          <p className="mt-8 text-lg md:text-xl max-w-xl opacity-90">
            Custom-designed cakes, fresh pastries, hot patties and bakery bites
            loved by Munger for years.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/919155926688"
              target="_blank"
              rel="noreferrer"
              className="bg-[#C97B63] px-6 py-3 rounded-full hover:bg-[#B86D56] transition"
            >
              Order on WhatsApp
            </a>

            <a
              href="tel:+919155926688"
              className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
            >
              091559 26688
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-[#F7EBDD] py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-2xl font-bold text-[#4A2C2A]">4.1★</h3>
            <p>364 Google Reviews</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#4A2C2A]">100%</h3>
            <p>Pure Vegetarian</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#4A2C2A]">Custom</h3>
            <p>Designer Cakes</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#4A2C2A]">Open</h3>
            <p>Till 10 PM</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#FFF8F0] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-[#4A2C2A] text-center">
            Freshly Baked Every Day
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                title: "All flavours of cakes",
                image: "/images/cake6.png",
              },
              {
                title: "Fresh Pastries",
                image: "/images/cake7.png",
              },
              {
                title: "Patties & Snacks",
                image: "/images/cake8.png",
              },
              {
                title: "Cookies & Rusks",
                image: "/images/cake9.png",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl overflow-hidden border border-[#E8D8C8]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#4A2C2A]">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Happy Bakery */}
      <section className="bg-[#F7EBDD] py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/images/cake6.png"
            alt="Cake"
            className="rounded-3xl w-full"
          />

          <div>
            <h2 className="text-5xl font-bold text-[#4A2C2A]">
              A trusted name in Munger.
            </h2>

            <ul className="mt-8 space-y-4 text-lg">
              <li>🌿 100% Pure Vegetarian Bakery</li>
              <li>🎂 Custom Cake Designs</li>
              <li>⭐ Rated 4.1★ by Customers</li>
              <li>📍 Easy to find in Munger</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section className="bg-[#4A2C2A] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-5xl font-bold">
              Come say hi.
            </h2>

            <p className="mt-6">
              Near Hotel Sitara, Dilawer Pur, Munger, Bihar 811201
            </p>

            <p className="mt-2">
              Open Daily · Closes 10 PM
            </p>

            <p className="mt-2">
              091559 26688
            </p>
          </div>

          <img
            src="/images/cake7.png"
            alt="Pastries"
            className="rounded-3xl w-full"
          />
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Home;