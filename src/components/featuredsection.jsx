function FeaturedSection() {
  const items = [
  {
    title: "All flavours of cakes",
    image: "/images/cake6.png",
    desc: "Custom-designed cakes for every celebration.",
  },
  {
    title: "Fresh Pastries",
    image: "/images/cake7.png",
    desc: "Truffle, pineapple, black-forest & more.",
  },
  {
    title: "Patties & Snacks",
    image: "/images/cake8.png",
    desc: "Famous paneer patty, pizzas, hot dogs.",
  },
  {
    title: "Cookies & Rusks",
    image: "/images/cake9.png",
    desc: "Packaged bakes to take home.",
  },
];

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <p className="uppercase tracking-widest text-[#C97B63] text-sm">
        Bestsellers
      </p>

      <h2 className="text-4xl md:text-5xl font-bold text-[#4A2C2A] mt-2">
        Freshly baked, every day
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {items.map((item) => (
          <div
            key={item.title}
            className="group bg-white rounded-3xl overflow-hidden border border-[#E8D8C8] hover:shadow-xl transition-all duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-60 w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold text-[#4A2C2A]">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedSection;