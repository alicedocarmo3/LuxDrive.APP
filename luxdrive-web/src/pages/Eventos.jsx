import React, { useEffect, useState } from "react";
import "./Eventos.css";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Events() {

  const [eventos, setEventos] = useState([]);
  const [eventoInfo, setEventoInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const eventosMock = [

      {
        titulo: "Encontro de Supercarros",
        descricao: "Ferrari, Lamborghini e Porsche reunidos.",
        detalhes:
          "Evento premium com exposição de supercarros raros, área VIP e convidados especiais.",
        local: "São Paulo - SP",
        data: "12 Julho 2026",
        nota: 4.9,
        ingressos: 42,
        imagem: "https://www.estadao.com.br/resizer/v2/7UP7ZS5DSZFPNLDD42UTWUMX2Y.jpg?quality=80&auth=46a9058aec5d82e1eefd71017a9da21f096ae6b2118aa6a76ed3bb545e8bcc7f&width=1262&height=710&smart=true",
        classeImagem: "imgSupercarros"
      },

      {
        titulo: "Fórmula 1 Experience",
        descricao: "Simuladores profissionais e transmissão oficial.",
        detalhes:
          "Experiência completa da Fórmula 1 com simuladores e telão ao vivo.",
        local: "Autódromo Internacional",
        data: "03 Agosto 2026",
        nota: 4.8,
        ingressos: 28,
        imagem: "https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg",
        classeImagem: "imgF1"
      },

      {
        titulo: "Drift Experience",
        descricao: "Batalhas de drift com pilotos profissionais.",
        detalhes:
          "Competição aberta ao público com carros preparados para drift.",
        local: "Pista Privada",
        data: "18 Setembro 2026",
        nota: 4.7,
        ingressos: 63,
        imagem: "https://res.cloudinary.com/activity-superstore/image/upload/t_large/v1686298467/web/products/ashd/ashd04.jpg",
        classeImagem: "imgDrift"
      },

      {
        titulo: "Museu de Carros Clássicos",
        descricao: "Exposição de veículos históricos e raridades automotivas.",
        detalhes:
          "Uma experiência única para amantes de carros clássicos.",
        local: "Museu Automotivo Nacional",
        data: "05 Outubro 2026",
        nota: 4.9,
        ingressos: 55,
        imagem: "https://s2-autoesporte.glbimg.com/YCeuGU_4kWhYKTYNntq9epvdjyQ=/0x0:1900x1070/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_cf9d035bf26b4646b105bd958f32089d/internal_photos/bs/2024/G/R/hcX4C3ShCmoYbicOP6aQ/museu-carde-campos-do-jordao-sp-leonardo-felix-2-.jpg",
        classeImagem: "imgMuseu"
      },

      {
        titulo: "Track Day Supercars",
        descricao: "Dirija supercarros em pista profissional.",
        detalhes:
          "Experiência exclusiva onde você pode dirigir Ferrari, Lamborghini e McLaren em uma pista oficial com instrutores.",
        local: "Autódromo de Interlagos",
        data: "22 Outubro 2026",
        nota: 4.9,
        ingressos: 30,
        imagem: "https://www.porschesprint.com/wp-content/uploads/elementor/thumbs/PSC_Sonoma_Parade-Laps-_Kyle-Schwab_13532-scaled-rhygikkb9g3l26eph7mifaqgh79rx79uzvem5hep3k.jpg",
        classeImagem: "imgTrackDay"
      },

      {
        titulo: "Festival de Muscle Cars",
        descricao: "Os clássicos americanos reunidos.",
        detalhes:
          "Exposição de Mustang, Camaro, Dodge Challenger e outros ícones dos muscle cars americanos.",
        local: "Rio de Janeiro - RJ",
        data: "14 Novembro 2026",
        nota: 4.8,
        ingressos: 50,
        imagem: "https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2025/04/Festival-Interlagos-2024-12.jpg?w=1200&h=900&crop=1",
        classeImagem: "imgMuscle"
      }

    ];

    setEventos(eventosMock);

  }, []);

  return (

    <div className="page">

      <div className="hero">

        <h1>Eventos Automotivos Exclusivos</h1>

        <p>
          Experiências únicas com supercarros, Fórmula 1 e drift para
          verdadeiros apaixonados por velocidade.
        </p>

      </div>

  <div className="eventsGrid">

{eventos.map((evento, index) => (

<motion.div
key={index}
className="eventCard"
initial={{ opacity:0, y:40 }}
animate={{ opacity:1, y:0 }}
transition={{ duration:0.5, delay:index*0.1 }}
>

{evento.ingressos <= 30 && (
<span className="badgeEsgotando">
🔥 Quase esgotado
</span>
)}

<img
src={evento.imagem}
className={`eventImage ${evento.classeImagem}`}
alt={evento.titulo}
/>

<div className="eventContent">

<div className="eventTop">

<h3>{evento.titulo}</h3>

<span className="rating">
⭐ {evento.nota}
</span>

</div>

<p>{evento.descricao}</p>

<div className="eventInfo">

<span>📅 {evento.data}</span>

<span>
📍 {evento.local}
</span>

</div>

<div className="tickets">
🎟 {evento.ingressos} ingressos restantes
</div>

<div className="buttons">

<button
className="btnPrimary"
onClick={() => navigate("/compra", { state: evento })}
>
Comprar
</button>

<button
className="btnSecondary"
onClick={() => setEventoInfo(evento)}
>
Detalhes
</button>

</div>

</div>

</motion.div>

))}

</div>

      {eventoInfo && (

        <div className="modal">

          <div className="modalBox">

            <h2>{eventoInfo.titulo}</h2>

            <p>{eventoInfo.detalhes}</p>

            <p>📍 {eventoInfo.local}</p>

            <button
              className="closeBtn"
              onClick={() => setEventoInfo(null)}
            >
              Fechar
            </button>

          </div>

        </div>

      )}

    </div>

  );
}

export default Events;