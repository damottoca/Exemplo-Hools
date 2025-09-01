import { useState } from 'react';
import './App.css'

function App(){

  var nome = "Carla";
  

const [name, setName] = useState("Valor Inicial")
const [sobrenome, setSobrenome] = useState("Damotta");


  function mudarNome(event){
    nome = event.target.value;

    setName(event.target.value)
  }

   function mudarSobrenome(event){
    setSobrenome(event.target.value)
  }

  return (
    <>
    <p>Informe seu nome</p>
    <input onChange={mudarNome}/>
    <p>{nome}</p>
    <p>Agora via useState : {name}</p>
    <input onChange ={mudarSobrenome}/>
    <p>Informe seu sobrenome</p>
     <p>Agora via useState : {sobrenome}</p>

    </>
  )

}

export default App
