export const CardProducto = ({ item }) => (
    <div>
        <h3>{item.nombre}</h3>
        <p>{item.precio}</p>
        {
            item.destacado && <span>producto destacado</span>
        }
    </div>
);