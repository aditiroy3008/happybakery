import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function About() {
  return (
    <>
      <Header />

      <section className="bg-[#4A2C2A] text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.3em] text-[#C97B63]">
            Happy Bakery
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            About Us
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg opacity-90">
            A House of Cake serving the people of Munger with fresh,
            delicious and 100% vegetarian bakery products.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF8F0] py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="/images/cake6.png"
            alt="Happy Bakery"
            className="rounded-3xl shadow-lg"
          />

          <div>
            <h2 className="text-4xl font-bold text-[#4A2C2A]">
              Our Story
            </h2>

            <p className="mt-6 text-lg text-gray-700 leading-8">
              Happy Bakery has become one of the most loved bakeries in
              Munger. From designer cakes and pastries to patties,
              cookies and bakery snacks, we focus on quality, taste and
              freshness every day.
            </p>

            <p className="mt-6 text-lg text-gray-700 leading-8">
              Whether it's a birthday, anniversary, wedding or any
              celebration, our team creates beautiful custom cakes that
              make every occasion special.
            </p>

            <div className="mt-8">
              <a
                href="https://wa.me/919155926688"
                target="_blank"
                rel="noreferrer"
                className="bg-[#C97B63] text-white px-6 py-3 rounded-full"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default About;