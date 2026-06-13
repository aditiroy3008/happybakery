function FeaturedCakes() {
  const cakes = [
    {
      name: "Chocolate Cake",
      price: "₹599",
    },
    {
      name: "Red Velvet Cake",
      price: "₹699",
    },
    {
      name: "Black Forest Cake",
      price: "₹649",
    },
  ];

  return (
    <section style={{ padding: "60px 20px" }}>
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "36px",
        }}
      >
        Our Best Sellers
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {cakes.map((cake, index) => (
          <div
            key={index}
            style={{
              width: "250px",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              textAlign: "center",
              background: "#fff",
            }}
          >
            <div
              style={{
                height: "180px",
                background: "#ffe5e5",
                borderRadius: "10px",
                marginBottom: "15px",
              }}
            ></div>

            <h3>{cake.name}</h3>
            <p>{cake.price}</p>

            <button
              style={{
                padding: "10px 20px",
                background: "#ff6b6b",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Order Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedCakes;