import { useParams } from "react-router-dom"
import cars from "../data/cars"

export default function CarDetails(){

const {id} = useParams()

const car = cars.find(c => c.id === Number(id))

if(!car){
return <h1>Carro não encontrado</h1>
}

return(

<div className="carDetails">

<img src={car.imagem} alt={car.nome}/>

<h1>{car.nome}</h1>

<p>{car.descricao}</p>

<ul>
<li>Ano: {car.ano}</li>
<li>KM: {car.km}</li>
<li>Preço: R$ {car.preco.toLocaleString()}</li>
</ul>

<button>Comprar</button>

</div>

)

}