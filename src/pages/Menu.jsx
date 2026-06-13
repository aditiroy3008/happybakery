import { useEffect, useState } from "react";
import Papa from "papaparse";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRLJNOiea_wSxbQSd7Z4dXSo_JQGZ6YOHPpsV4OyQnOz9Y_hAqUowX-uMgGKc_FYrdZXbIW1bF0ywtZ/pub?output=csv";

function Menu() {
  const [menuData, setMenuData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    async function loadMenu() {
      try {
        const response = await fetch(SHEET_URL);
        const csv = await response.text();

        const result = Papa.parse(csv, {
          header: true,
          skipEmptyLines: true,
        });

        const availableItems = result.data.filter(
          (item) =>
            item.Available?.toLowerCase().trim() === "yes"
        );

        setMenuData(availableItems);
      } catch (error) {
        console.error(error);
      }
    }

    loadMenu();
  }, []);

  const filteredItems = menuData.filter((item) => {
    const matchesSearch = item.Name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.Category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const groupedMenu = filteredItems.reduce((acc, item) => {
    const category = item.Category?.trim();

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(item);

    return acc;
  }, {});

  const getCategoryImage = (category) => {
    switch (category) {
      case "CAKE":
        return "/images/cake6.png";

      case "PASTRY":
        return "/images/cake7.png";

      case "SNACKS & PIZZA":
        return "/images/cake8.png";

      default:
        return "/images/cake6.png";
    }
  };

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="bg-[#4A2C2A] text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[0.3em] text-[#C97B63]">
            Happy Bakery
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-4">
            Our Menu
          </h1>

          <p className="max-w-2xl mx-auto mt-6 text-lg opacity-90">
            Freshly baked cakes, pastries, pizzas and snacks prepared
            every day with care.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="bg-[#FFF8F0] py-8 border-b border-[#E8D8C8]">
        <div className="max-w-7xl mx-auto px-6">

          <input
            type="text"
            placeholder="Search menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-96 px-5 py-3 rounded-full border border-[#D8C4B6] focus:outline-none"
          />

          <div className="flex flex-wrap gap-3 mt-6">
            {[
              "All",
              "CAKE",
              "PASTRY",
              "SNACKS & PIZZA",
            ].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full transition ${
                  selectedCategory === category
                    ? "bg-[#C97B63] text-white"
                    : "bg-white border border-[#D8C4B6] text-[#4A2C2A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Menu */}

<section className="relative overflow-hidden">

{/* Faded Storefront Background */}

  <div
    className="absolute inset-0 bg-center bg-cover opacity-5"
    style={{
      backgroundImage: "url('/images/front.jpg')",
    }}
  />

{/* Cream Overlay */}

  <div className="absolute inset-0 bg-[#F7EBDD]/95" />

{/* Content */}

  <div className="relative z-10">

```
{Object.entries(groupedMenu).map(([category, items], index) => (
  <div
    key={category}
    className={`py-24 ${
      index % 2 === 0
        ? "bg-transparent"
        : "bg-white/20"
    }`}
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>
          <h2 className="text-5xl font-serif text-[#4A2C2A] mb-4">
            {category}
          </h2>

          <p className="text-[#C97B63] text-lg mb-10">
            Freshly prepared every day.
          </p>

          <div className="space-y-5">
            {items.map((item, index) => (
              <div
                key={index}
                className="border-b border-[#D8C4B6] pb-4"
              >
                <div className="flex items-center gap-4">

                  <h3 className="font-semibold text-xl md:text-2xl text-[#4A2C2A]">
                    {item.Name}
                  </h3>

                  <div className="flex-1 border-b border-dotted border-[#C97B63]"></div>

                  <span className="text-lg md:text-xl font-bold text-[#C97B63] whitespace-nowrap">
                    ₹{item.Price}
                  </span>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          <img
            src={getCategoryImage(category)}
            alt={category}
            className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
          />
        </div>

      </div>
    </div>
  </div>
))}
```

  </div>
</section>

      {/* CTA */}
      <section className="bg-[#4A2C2A] text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Looking for a Custom Cake?
          </h2>

          <p className="mt-6 text-lg opacity-90">
            Share your design with us on WhatsApp and we'll create the
            perfect cake for your celebration.
          </p>

          <a
            href="https://wa.me/919155926688?text=Hi Happy Bakery, I want a custom cake."
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-8 bg-[#C97B63] text-white px-8 py-4 rounded-full hover:bg-[#B86D56] transition"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default Menu;