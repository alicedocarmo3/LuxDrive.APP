import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const title = "PURE AUTOMOTIVE OBSESSION";

  return (
    <>
      <Navbar />

      <section className="hero">
        <div>
          <h2 className="reveal-text">
            {title.split("").map((letter, index) => (
              <span
                key={index}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
          </h2>

          <p className="fade-subtitle">
            WHERE PERFORMANCE MEETS ART
          </p>
        </div>
      </section>

      <section className="about">
        <h3>ABOUT LUXDRIVE</h3>
        <p>
          LuxDrive é um espaço dedicado à cultura automotiva de alto nível.
          Celebramos engenharia, design e performance. Não vendemos carros —
          exaltamos máquinas que definem eras.
        </p>
      </section>

      <Footer />
    </>
  );
}

export default Home;