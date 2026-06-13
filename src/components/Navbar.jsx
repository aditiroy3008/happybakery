function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 50px",
        background: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2>🍰 Happy Bakery</h2>

      <div>
        <a href="#" style={{ marginRight: "20px" }}>Home</a>
        <a href="#" style={{ marginRight: "20px" }}>Menu</a>
        <a href="#" style={{ marginRight: "20px" }}>Gallery</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;