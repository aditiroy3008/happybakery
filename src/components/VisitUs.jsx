function VisitUs() {
  return (
    <section className="bg-[#4A2C2A] text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h2 className="text-5xl font-bold">
            Come say hi.
          </h2>

          <p className="mt-6 text-lg opacity-90">
            Near Hotel Sitara, in front of Sitaria Petrol Pump,
            Dilawer Pur, Munger, Bihar 811201
          </p>

          <p className="mt-3 opacity-80">
            Open Daily · Closes 10 PM
          </p>

          <p className="mt-2 opacity-80">
            091559 26688
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-[#C97B63] px-6 py-3 rounded-full">
              Get Directions
            </button>

            <button className="border border-white px-6 py-3 rounded-full">
              See Menu
            </button>
          </div>
        </div>

        <img
          src="/images/cake7.png"
          alt="Fresh pastries"
          className="rounded-3xl w-full h-[450px] object-cover"
        />
      </div>
    </section>
  );
}

export default VisitUs;