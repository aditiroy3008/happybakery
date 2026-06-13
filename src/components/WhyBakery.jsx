function WhyBakery() {
  const points = [
    "100% Pure Vegetarian",
    "Custom Cake Designs",
    "4.1★ Google Rating",
    "Freshly Baked Daily",
  ];

  return (
    <section className="bg-[#FDF5EE] py-20">
      <div className="max-w-6xl mx-auto px-4">
        <p className="uppercase tracking-widest text-[#C97B63]">
          Why Happy Bakery
        </p>

        <h2 className="text-5xl font-bold text-[#4A2C2A] mt-3">
          A trusted name in Munger.
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {points.map((item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-2xl shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyBakery;