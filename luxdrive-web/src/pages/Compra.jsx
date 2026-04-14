import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { MapPin, Calendar, Ticket, Users } from "lucide-react";
import "./Compra.css";

function Compra(){

const location = useLocation();
const navigate = useNavigate();
const evento = location.state;

const [quantidade,setQuantidade] = useState(1);
const [tipoIngresso,setTipoIngresso] = useState("");
const [pagamento,setPagamento] = useState("");
const [modal,setModal] = useState(null);
const [ingresso,setIngresso] = useState(false);

const [erroIngresso,setErroIngresso] = useState("");
const [erroPagamento,setErroPagamento] = useState("");

const precos={
meia:495,
inteira:990,
vip:2090
};

function total(){
return (precos[tipoIngresso] || 0) * quantidade;
}

function abrirPagamento(){

let erro=false;

if(!tipoIngresso){
setErroIngresso("Selecione um tipo de ingresso");
erro=true;
}else{
setErroIngresso("");
}

if(!pagamento){
setErroPagamento("Selecione uma forma de pagamento");
erro=true;
}else{
setErroPagamento("");
}

if(erro) return;

setModal(pagamento);

}

function confirmarPagamento(){
setModal(null);
setIngresso(true);
}

function fecharModal(){
setModal(null);
}

if(ingresso){

return(

<div className="ticketPage">

<h1 className="titleTicket">Seu Ingresso</h1>

<div className="ticketCard">

<div className="ticketLeft">

<h2>{evento?.titulo}</h2>

<div className="ticketInfo">
<MapPin size={16}/>
<p>{evento?.local}</p>
</div>

<div className="ticketInfo">
<Calendar size={16}/>
<p>{evento?.data}</p>
</div>

<div className="ticketInfo">
<Ticket size={16}/>
<p>{tipoIngresso}</p>
</div>

<div className="ticketInfo">
<Users size={16}/>
<p>{quantidade}</p>
</div>

</div>

<div className="ticketDivider"></div>

<div className="ticketRight">

<QRCodeCanvas
value={`${evento?.titulo}-${tipoIngresso}-${quantidade}`}
size={150}
/>

<p className="scanText">
Apresente o QR Code na entrada
</p>

</div>

</div>

<div className="ticketButtons">

<button
className="downloadBtn"
onClick={()=>window.print()}
>
Baixar ingresso
</button>

<button
className="voltarBtn"
onClick={()=>navigate("/")}
>
Voltar
</button>

</div>

</div>

);
}

return(

<div className="compraWrapper">

<div className="compraLayout">

<div className="compraMain">

<div className="topBar">

<h1>Comprar Ingresso</h1>

<button
className="fecharCompra"
onClick={()=>navigate(-1)}
>
✕
</button>

</div>

<div className="eventoInfo">

<img src={evento?.imagem} alt="evento"/>

<div>

<h2>{evento?.titulo}</h2>

<div className="iconText">
<MapPin size={16}/>
<p>{evento?.local}</p>
</div>

<div className="iconText">
<Calendar size={16}/>
<p>{evento?.data}</p>
</div>

</div>

</div>

<h3>Tipo de ingresso</h3>

{erroIngresso && <span className="erro">{erroIngresso}</span>}

<div className="ingressoGrid">

<div
className={`ticketOption ${tipoIngresso==="meia"?"active":""}`}
onClick={()=>setTipoIngresso("meia")}
>
<h4>Meia</h4>
<p>R$495</p>
</div>

<div
className={`ticketOption ${tipoIngresso==="inteira"?"active":""}`}
onClick={()=>setTipoIngresso("inteira")}
>
<h4>Inteira</h4>
<p>R$990</p>
</div>

<div
className={`ticketOption vip ${tipoIngresso==="vip"?"active":""}`}
onClick={()=>setTipoIngresso("vip")}
>
<h4>VIP</h4>
<p>R$2090</p>
</div>

</div>

<h3>Quantidade</h3>

<div className="quantidadeBox">

<button onClick={()=>quantidade>1 && setQuantidade(quantidade-1)}>
-
</button>

<span>{quantidade}</span>

<button onClick={()=>setQuantidade(quantidade+1)}>
+
</button>

</div>

<h3>Forma de pagamento</h3>

{erroPagamento && <span className="erro">{erroPagamento}</span>}

<div className="paymentOptions">

<button
onClick={()=>setPagamento("pix")}
className={pagamento==="pix"?"active":""}
>
Pix
</button>

<button
onClick={()=>setPagamento("cartao")}
className={pagamento==="cartao"?"active":""}
>
Cartão
</button>

<button
onClick={()=>setPagamento("boleto")}
className={pagamento==="boleto"?"active":""}
>
Boleto
</button>

</div>

</div>

<div className="resumoCompra">

<h2>Resumo</h2>

<div className="resumoItem">
<span>Ingresso</span>
<b>{tipoIngresso || "-"}</b>
</div>

<div className="resumoItem">
<span>Quantidade</span>
<b>{quantidade}</b>
</div>

<div className="resumoTotal">

<span>Total</span>

<h3>
R$ {total().toLocaleString("pt-BR")}
</h3>

</div>

<button
className="btnComprarResumo"
onClick={abrirPagamento}
>
Ir para pagamento
</button>

</div>

</div>

{modal && (

<div className="modal">

<div className="modalBox">

<button
className="closeModal"
onClick={fecharModal}
>
✕
</button>

<h2>Pagamento</h2>

{modal==="pix" && (
<>
<p>Escaneie o QR Code para pagar com Pix</p>

<QRCodeCanvas
value="pagamento-pix-evento"
size={200}
/>
</>
)}

{modal==="cartao" && (
<p>Pagamento com cartão aprovado!</p>
)}

{modal==="boleto" && (
<>
<p>Use o código de barras abaixo para pagar</p>

<img
className="barcodeImg"
src="https://barcode.tec-it.com/barcode.ashx?data=12345678901234567890&code=Code128"
alt="boleto"
/>
</>
)}

<button
className="confirmarPagamento"
onClick={confirmarPagamento}
>
Confirmar pagamento
</button>

</div>

</div>

)}

</div>

);

}

export default Compra;