function Hero() {
  return (
    <section style={styles.hero}>
      <h1>Welcome to Foodie Heaven 🍽️</h1>
      <p>Delicious food delivered with love ❤️</p>

      <button
        style={styles.button}
        onClick={() => alert("Order placed 🍕")}
      >
        Order Now
      </button>
    </section>
  );
}

const styles = {
  hero: {
    height: "80vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=60')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Hero;