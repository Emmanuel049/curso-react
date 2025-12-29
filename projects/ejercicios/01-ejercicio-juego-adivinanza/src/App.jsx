import './App.css';
import { useEffect, useState } from 'react';

function Header() {
  return (
    <header>
      <h1>Juego de Adivinanza</h1>
    </header>
  );
}

function Juego({ maximo }) {
  // TODO: Crear estados con useState para:
  // - numeroJugador (el número que ingresa el jugador)
  // - numeroMaquina (el número aleatorio generado)
  // - resultado (el mensaje de resultado)
  // - esCorrecto (booleano para indicar si adivinó o no)

  const [numeroJugador, setNumeroJugador] = useState(0);
  const [numeroMaquina, setNumeroMaquina] = useState(0);
  const [resultado, setResultado] = useState("");
  const [esCorrecto, setEsCorrecto] = useState(false);
  const [cantidadIntentos, setCantidadIntentos] = useState(0);



  // TODO: Crear una función para manejar el cambio del input (actualizar numeroJugador)
  // Pista: usa e.target.value y recuerda convertirlo a número.



  // TODO: Crear una función para verificar el número
  // - Si el número del jugador es igual al número aleatorio => mostrar mensaje de acierto
  // - Si no => mostrar mensaje de error
  // - Siempre generar un nuevo número aleatorio con Math.floor(Math.random() * maximo) + 1

  useEffect(() => {
    setNumeroMaquina(Math.floor(Math.random() * maximo) + 1);
  }, []);

  useEffect(() => {
    const elemento = document.querySelector(".resultado");
    if (elemento) {
      if (esCorrecto){
        elemento.style.color = "green";
      }else{
        elemento.style.color = "red";
      }
    }
  }, [esCorrecto]);

function AdivinarNumero() {
  setCantidadIntentos(cantidadIntentos + 1);
  if (numeroJugador == numeroMaquina) {
    setEsCorrecto(true);
    setResultado(`¡Felicidades! Adivinó el número. Es ${numeroMaquina}`)
  } else {
    setEsCorrecto(false);
    setResultado("Incorrecto, intente nuevamente.");
  }
  setNumeroMaquina(Math.floor(Math.random() * maximo) + 1);
}

function ReiniciarJuego(){
  setEsCorrecto(false);
  setResultado("");
  setCantidadIntentos(0);
}


return (
  <div>
    <form>
      {/* TODO: Input controlado para ingresar el número */}
      <input
        type="number"
        min="1"
        max={maximo}
        placeholder="Ingresa un número del 1 al 10"
        onChange={(e) => setNumeroJugador(e.target.value)}
      />
      <button type="button" onClick={AdivinarNumero}>Adivinar</button>
    </form>

    {/* TODO: Mostrar el resultado con una clase dinámica si adivinó */}
    <div className="resultado">
      <p>
        {resultado}
      </p>
    </div>
    <p>Cantidad de Intentos: {cantidadIntentos}</p>
    <button type="button" onClick={ReiniciarJuego}>Reiniciar Juego</button>
  </div>
);
}



function App() {
  return (
    <div className="App">
      <Header />
      <Juego maximo={10} />
      <footer>¡Intenta adivinar el número entre 1 y 10!</footer>
    </div>
  );
}

export default App;

