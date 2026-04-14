import { useState } from "react"

export default function Admin(){

const [nome,setNome] = useState("")
const [preco,setPreco] = useState("")
const [imagem,setImagem] = useState("")

function cadastrar(){

const novoCarro = {
nome,
preco,
imagem
}

console.log("Carro cadastrado:",novoCarro)

alert("Carro cadastrado no console!")

}

return(

<div className="adminPage">

<h1>Cadastrar Veículo</h1>

<input
placeholder="Nome"
onChange={(e)=>setNome(e.target.value)}
/>

<input
placeholder="Preço"
onChange={(e)=>setPreco(e.target.value)}
/>

<input
placeholder="URL da imagem"
onChange={(e)=>setImagem(e.target.value)}
/>

<button onClick={cadastrar}>
Cadastrar
</button>

</div>

)

}