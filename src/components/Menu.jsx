function Menu() {
  const items = [
    {
      name: "Pizza",
      price: "₹250",
      image:
        "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600&q=60"
    },
    {
      name: "Burger",
      price: "₹120",
      image:
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=60"
    },
    {
      name: "Pasta",
      price: "₹180",
      image:
        "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=60"
    },
    {
      name: "Ice Cream",
      price: "₹90",
      image:
        "https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=60"
    },
  ];

  return (
    <section style={styles.section}>
      <h2>Our Menu 🍽️</h2>

      <div style={styles.container}>
        {items.map((item, index) => (
         <div
          key={index}
          style={styles.card}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
         >
         <img src={item.image} style={styles.img} />
            <h3 style={styles.title}>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px",
    textAlign: "center",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
 card: {
  width: "200px",
  padding: "15px",
  backgroundColor: "#1c1c1c",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
  textAlign: "center",
  color: "white",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  cursor: "pointer",
 },
  img: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  title: {
    color: "#ff4d4d",
    margin: "10px 0 5px 0",
  },
};
const addHoverEffect = () => {
  const cards = document.querySelectorAll(".menu-card");

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
    });
  });
};

setTimeout(addHoverEffect, 100);

export default Menu;