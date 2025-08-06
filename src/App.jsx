import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  // Estado para almacenar la tasa de cambio/conversión y la función encargada de extraer esa tasa de cambio
    const[valorCambio, setValorCambio] = useState(null);
  
  //useEffect la utilizamos para llamar a APIs externas y obtener datos del servidor, manipular el DOM, entre otras

    const eurosRef = useRef();
    const[inputEuros, setInputEuros] = useState('');
    const manejarInputEuros=(e)=>{
      setInputEuros(e.target.value);
    }
    const [resultadoDolares, setResultadoDolares] = useState('');

    useEffect(()=>{

      const llamaApiCambio=async()=>{
        try{
          const respuesta=await fetch('https://v6.exchangerate-api.com/v6/a5fb7ca164d6727432f13ddb/latest/USD');
          // Constante que verdaderamente nos interesa, lo que obtenemos del servidor, de la api. Aquí accedemos al json
          const datos= await respuesta.json();
          console.log(datos);

          // Con esta función accedemos a la tasa de conversión del dolar
          setValorCambio(datos.conversion_rates.USD);
        }catch(error){
          console.error("Error al acceder a la API: ", error);
        }
      };

      llamaApiCambio();
    }, []);

    const calcular = () => {
      const eurosValor = parseFloat(eurosRef.current.value);
      
      setResultadoDolares((eurosValor * valorCambio).toFixed(2));

      eurosRef.current.value = '';
    }

  return (
    <>
      <header>
        <h1>Conversor Euro-Dólar</h1>
      </header> 
      
      <div className='formulario'>
        <input type='number' ref={eurosRef} value= {inputEuros} onChange={manejarInputEuros} id='input-euros' name='input-euros' placeholder='Cifra en euros' />
        <button onClick={calcular}>Convertir</button> 
      </div>
        
          

      {resultadoDolares!='' && <h3>Con una tasa de conversión de {valorCambio}, <br /> {inputEuros}€ son → {resultadoDolares}$</h3>}
      

    </>
  )
}

export default App
