
import {HolaMundo} from './components/HolaMundo.tsx'
import { Contador } from "./components/Contador.tsx";
import { CardProducto } from './components/Card.tsx';

function App() {
  const frutas = ["manzana", "platano", "pera"]
  const productos = [{
    nombre: "laptop",
    precio: 100,
    destacado: true
  },
  {
    nombre: "mouse",
    precio: 20,
    destacado: false
  },
  {
    nombre: "teclado",
    precio: 50,
    destacado: false
  }
]
  return(
    <div className='bg-amber-950 h-screen text-white'>
    <HolaMundo />
    <Contador />
    {
      frutas.map((item, index) => {
        return(
          <div key={index}>
            {item}
          </div>
        )
      })
    }
    <span>Productos</span>
    {
      productos.map((item, index) => (
        <CardProducto key={index} item={item}/>
      ))
    }

    </div>
  )
}
export default App;
