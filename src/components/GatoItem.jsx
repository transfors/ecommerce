import { Link } from "react-router-dom"
import { useCartContext } from "../context/CartContext"
import { useAuthContext } from "../context/AuthContext"

const GatoItem = ({ gato, onEditar, onEliminar }) => {

    const { usuario } = useAuthContext()

    const {
        cart,
        addToCart,
        decreaseFromCart,
    } = useCartContext()

    const itemEnCarrito = cart.find(item => item.id === gato.id)
    const cantidad = itemEnCarrito ? itemEnCarrito.quantity : 0

    const esAdmin = usuario?.nombre === "admin"

    return (
        <li
            className="card shadow-lg border-secondary-subtle bg-info-subtle rounded mascota"           
            aria-label={`Mascota ${gato.nombre}`} >
            <img
                className="card-img-top rounded-4 p-2 w-100 h-100 objet-fit-cover"
                src={gato.imagen} alt={`Foto de ${gato.nombre}`}
            />
            <span className="fw-bold fs-5 mt-2 pb-1">{gato.nombre}</span>
            <span className="fs-6 px-2 pb-1">
                <strong>Descripción:</strong> {gato.descripcion}
            </span>
            <span className="fs-6 pb-1">
                <strong>Categoría:</strong> {gato.categoria}
            </span>
            <span className="fw-bold fs-6 pb-3">
                Precio: $ {gato.precio}
            </span>

            <div className="border-bottom border-top border-secondary-subtle">
                {cantidad === 0 && (
                    <button
                        className="btn text-light bg-success m-2 rounded"
                        onClick={() => addToCart(gato)}
                        aria-label={`Adoptar a ${gato.nombre}`}
                    >
                        Adoptar
                    </button>
                )}

                {cantidad > 0 && (
                    <div className="d-flex justify-content-center align-items-center p-3 gap-3 border-bottom border-secondary-subtle">
                        <button
                            className="btn btn-danger rounded btn-sm"
                            onClick={() => decreaseFromCart(gato.id)}
                            aria-label={`Quitar una unidad de ${gato.nombre}`}
                        >
                            -
                        </button>

                        <span className="fw-bold">
                            {cantidad} gato{cantidad > 1 ? "s" : ""}
                        </span>

                        <button
                            className="btn btn-success rounded btn-sm"
                            onClick={() => addToCart(gato)}
                            aria-label={`Agregar una unidad de ${gato.nombre}`}
                        >
                            +
                        </button>
                    </div>
                )}

                <Link to={`/gatos/${gato.id}/${gato.nombre}`} state={{ gato }}
                aria-label={`Ver detalles de ${gato.nombre}`}>
                    <button className="btn text-light bg-primary m-2 rounded border border-top">
                        Más detalles
                    </button>
                </Link>
            </div>

            {esAdmin && (
                <div className="btn-admin-container bg-secondary pt-3">
                    <button
                        onClick={onEditar}
                        className="btn text-light mb-4 bg-success m-2 rounded"
                        aria-label={`Editar información de ${gato.nombre}`}
                    >
                        Editar
                    </button>
                    <button
                        onClick={onEliminar}
                        className="btn text-light mb-4 bg-danger m-2 rounded"
                        aria-label={`Eliminar a ${gato.nombre}`}
                    >
                        Eliminar
                    </button>
                </div>
            )}
        </li>
    )
}

export default GatoItem
