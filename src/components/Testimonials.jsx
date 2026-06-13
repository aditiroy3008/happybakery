function Testimonials() {
  const reviews = [
  {
    name: "Kumar Gaurav",
    text: "One and only veg bakery for cakes. They designed our cake as per choice with minimal fondant and the taste was best."
  },
  {
    name: "Sonu Kumar",
    text: "One of the prominent bakery in Munger. Do try the patties especially paneer patty."
  },
  {
    name: "Masoom Poddar",
    text: "Good quality and many varieties of cakes, pastries, burgers, patties and breads."
  },
  {
    name: "Ketan Keshav",
    text: "One of the best bakeries of Munger."
  }
];
  return (
    <section className="bg-[#FFF8F0] py-20">
      <div className="max-w-6xl mx-auto px-4">
        <p className="uppercase tracking-widest text-[#C97B63] text-center">
          From our customers
        </p>

        <h2 className="text-5xl text-center font-bold text-[#4A2C2A] mt-2">
          Loved Across Munger
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 border border-[#E8D8C8]"
            >
              ⭐⭐⭐⭐⭐

              <p className="mt-4 text-gray-600">
                "{review.text}"
              </p>
              <p className="mt-2 font-bold text-[#4A2C2A]">
                — {review.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;