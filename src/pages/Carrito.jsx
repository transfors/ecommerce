import { Link, useNavigate } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"
import { useCartContext } from "../context/CartContext"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTrash } from "@fortawesome/free-solid-svg-icons"
import { toast } from "react-toastify"
import { useLogout } from "../hooks/useLogout"

function Carrito() {
  const { usuario } = useAuthContext();
  const { cart, addToCart, decreaseFromCart, removeFromCart, clearCart, total } = useCartContext();
  const navigate = useNavigate()
  const handleLogout = useLogout()

  const comprar = () => {
    toast.success("¡Compra realizada con éxito!")
    clearCart()
    navigate("/gatos")
  }
  
  return (
    <div className="container">
      <div className="text-center mb-3">
        <h2 className="fs-6"><strong>Usuario:</strong> {usuario?.nombre}</h2>
        <p><strong>Email:</strong> {usuario?.email}</p>
        <button
          onClick={handleLogout}
          className="btn btn-secondary mb-3 rounded"
        >
          Cerrar sesión
        </button>
        <hr />
      </div>

      <div>
        <h2 className="text-center fw-bold bg-primary-subtle text-primary mb-4 rounded p-2">
          Ticket de Compras
        </h2>

        {cart.length === 0 ? (
          <div className="text-center">
            <p><strong>El carrito está vacío</strong></p>
            <Link to="/gatos" className="text-decoration-none">
              <button className="btn btn-secondary mt-3 rounded">
                Ver otras mascotas
              </button>
            </Link>
          </div>
        ) : (
          <div className="row justify-content-center">
            <div className="col-12" style={{ maxWidth: "700px" }}>

              <div className="products-list">
                {cart.map((item, index) => (
                  <div
                    key={index}
                    className="d-flex border border-primary-subtle rounded p-2 mb-3"
                  >
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      width="55"
                      height="70"
                      className="rounded border object-fit-cover me-2"
                    />

                    <div className="flex-grow-1 fs-6 d-flex flex-column">
                      {item.nombre}
                      <div className="d-flex align-items-center gap-2 mt-1">
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => decreaseFromCart(item.id)}
                        >
                          -
                        </button>
                        <span className="fw-bold">{item.quantity}</span>
                        <button
                          className="btn btn-primary
                           btn-sm"
                          onClick={() => addToCart(item)}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="d-flex flex-column align-items-end ms-3 text-nowrap" >
                      <span className="fs-6">
                        $ {(item.precio * item.quantity).toFixed(2)}
                      </span>
                      <FontAwesomeIcon
                        icon={faTrash}
                        className="text-danger cursor-pointer fs-5 mt-2"
                        onClick={() => removeFromCart(index)}/>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-center align-items-center pt-4 gap-3 flex-wrap">
                <button
                  onClick={clearCart}
                  className="btn btn-danger fw-bold rounded fs-6"
                >
                  Vaciar Carrito
                </button>
                <Link to="/gatos" className="text-decoration-none">
                  <button className="btn btn-primary fw-bold rounded">
                    Ver más mascotas
                  </button>
                </Link>
              </div>

              <h3 className="fs-5 fw-bold text-dark bg-light text-center rounded-4 mt-4 py-2 shadow-sm">
                Total a pagar: $ {Number(total).toFixed(2)}
              </h3>

              <div className="d-flex justify-content-center mb-5 align-items-center pt-3 gap-3 flex-wrap">
                <button
                  onClick={comprar}
                  className="btn btn-success fw-bold rounded fs-6">
                  Confirmar y Pagar
                </button>

                <button
                  onClick={() => navigate("/gatos")}
                  className="btn btn-secondary fw-bold rounded fs-6">
                  Cancelar
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Carrito;
