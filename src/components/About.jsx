function About() {
  return (
    <section style={styles.section}>
      <h2>About Us 🧑‍🍳</h2>

      <p style={styles.text}>
        Welcome to Foodie Heaven 🍽️. We serve delicious, fresh and high-quality food.
        Our goal is to make every meal special and memorable.
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "50px",
    textAlign: "center",
    backgroundColor: "#fff8f8",
  },
  text: {
    maxWidth: "600px",
    margin: "0 auto",
    fontSize: "18px",
    color: "#444",
    lineHeight: "1.6",
  },
};

export default About;