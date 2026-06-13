import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function Contact() {
  return (
    <>
      <Header />

      <section className="bg-[#4A2C2A] text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.3em] text-[#C97B63]">
            Happy Bakery
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Contact Us
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-lg opacity-90">
            We'd love to hear from you. Visit our bakery or place your
            order through WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF8F0] py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          <div>
            <h2 className="text-4xl font-bold text-[#4A2C2A]">
              Visit Happy Bakery
            </h2>

            <div className="mt-8 space-y-4 text-lg">
              <p>
                📍 Near Hotel Sitara, in front of Sitaria Petrol Pump,
                Dilawer Pur, Munger, Bihar 811201
              </p>

              <p>
                📞 091559 26688
              </p>

              <p>
                🕙 Open Daily · Closes 10 PM
              </p>
            </div>

            <div className="mt-8 flex gap-4 flex-wrap">
              <a
                href="https://wa.me/919155926688"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] text-white px-6 py-3 rounded-full"
              >
                WhatsApp Us
              </a>

              <a
                href="tel:+919155926688"
                className="bg-[#C97B63] text-white px-6 py-3 rounded-full"
              >
                Call Now
              </a>
            </div>
          </div>

          <div>
            <iframe
              title="Happy Bakery Map"
              src="https://www.google.com/maps?q=Happy+Bakery+Munger+Bihar&output=embed"
              width="100%"
              height="450"
              style={{
                border: 0,
                borderRadius: "24px",
              }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Contact;