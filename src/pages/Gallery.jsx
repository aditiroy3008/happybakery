import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function Gallery() {
  const images = [
    "/images/cake6.png",
    "/images/cake2.png",
    "/images/cake3.png",
    "/images/cake4.png",
    "/images/cake5.png",
    "/images/cake1.png",
    "/images/cake7.png",
    "/images/cake8.png",
    "/images/cake9.png",
  ];

  return (
    <>
      <Header />

      <section className="bg-[#4A2C2A] text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.3em] text-[#C97B63]">
            Happy Bakery
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Gallery
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-lg opacity-90">
            A collection of our cakes, pastries, snacks and bakery creations.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF8F0] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl bg-white border border-[#E8D8C8] hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Gallery;