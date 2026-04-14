import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">About Legacy Drive</h1>

      <p className="about-text">
        O Legacy Drive é uma plataforma dedicada aos verdadeiros amantes de carros.
        Unimos luxo, potência e história em um só lugar. Aqui, cada motor tem uma alma,
        cada clássico carrega um legado e cada superesportivo representa o futuro da engenharia automotiva.
        Do ronco inconfundível de uma Ferrari clássica à tecnologia de ponta de uma Porsche moderna,
        celebramos máquinas que marcaram gerações.
      </p>

      <div className="about-section">
        <h2>Missão</h2>
        <p>
          Conectar apaixonados por carros através de conteúdo premium sobre motores,
          esportivos, luxo, clássicos e eventos automotivos.
        </p>
      </div>

      <div className="about-section">
        <h2>Visão</h2>
        <p>
          Se tornar uma das maiores plataformas automotivas digitais da América Latina.
        </p>
      </div>
    </div>
  );
}

export default About;