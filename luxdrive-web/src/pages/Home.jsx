import LuxuryCar3D from "../components/LuxuryCar3D";

export default function Home() {
  return (
    <div>

      {/* HERO (texto principal) */}
      <section className="hero">
        <h1 className="fade-in">LEGACY DRIVE</h1>
        <p className="fade-in delay">
          Potência, história e exclusividade em um só lugar.
        </p>
      </section>

      {/* CARRO 3D ABAIXO */}
      <section className="car-section">
        <LuxuryCar3D />
      </section>

    </div>
  );
}