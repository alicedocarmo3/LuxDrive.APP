import React from "react";

function VeiculoCard({ veiculo }) {
  return (
    <div className="cardVeiculo">

      <img src={veiculo.imagem} alt={veiculo.nome} />

      <div className="infoVeiculo">
        <h2>{veiculo.nome}</h2>

        <p>
          {veiculo.ano} • {veiculo.km} km
        </p>

        <span className="preco">{veiculo.preco}</span>

        <button>Ver veículo</button>
      </div>

    </div>
  );
}

export default VeiculoCard;