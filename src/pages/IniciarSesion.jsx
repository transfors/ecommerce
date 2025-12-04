import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"
import { toast } from "react-toastify"

export default function IniciarSesion() {

  const { iniciarSesion } = useAuthContext()
  const navigate = useNavigate()
  const ubicacion = useLocation()

  const [formulario, setFormulario] = useState({ nombre: "", email: "" })

  const manejarEnvio = (e) => {
    e.preventDefault()

      if (formulario.nombre === "admin" && formulario.email === "1234@admin") {        
        localStorage.setItem("authEmail", formulario.email)
        iniciarSesion("admin", formulario.email)
        navigate("/dashboard")
      }
      else if (formulario.nombre && formulario.email && formulario.nombre !=="admin") {        
        localStorage.setItem("authEmail", formulario.email)
        iniciarSesion(formulario.nombre, formulario.email)
        if (ubicacion.state?.cart) {
          navigate("/carrito", { state: { cart: ubicacion.state.cart } })
        } else {
          navigate("/gatos")
        }
      } else {
        toast.warn("Credenciales de administrador incorrectas. Usa: admin / 1234@admin")
      }
    }  

  return (
    <>
      <div className="d-flex justify-content-center align-items-start px-2">
        <form
          onSubmit={manejarEnvio}
          className="bg-primary-subtle p-4 rounded-3 shadow w-100 mw-50"
          aria-label="Formulario de inicio de sesión">
          <h3 className="fw-bold text-primary mb-4 text-center border-bottom pb-2">Iniciar Sesión</h3>
          <div className="mb-3">
            <input
              type="text"
              placeholder="Nombre completo"
              aria-label="Ingresar nombre completo"
              value={formulario.nombre}
              onChange={(e) =>
                setFormulario({ ...formulario, nombre: e.target.value })
              }
              className="form-control rounded"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              placeholder="Email"
              aria-label="Ingresar dirección de correo electrónico"
              value={formulario.email}
              onChange={(e) =>
                setFormulario({ ...formulario, email: e.target.value })
              }
              className="form-control rounded"
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100 mb-2 rounded-3"
          aria-label="Iniciar sesión">
            Iniciar Sesión
          </button>
          <button type="button" onClick={() => navigate('/')} className="btn btn-secondary rounded-3 w-100"
            aria-label="Cancelar e ir a la página principal"
            >
            Cancelar
          </button>
        </form>
      </div>
      <div>
        <p
          className="mt-4 text-center text-muted fs-7">
          <strong>Credenciales de prueba para Dashboard:</strong>
          <br />
          Nombre: admin
          <br />
          Email: 1234@admin
        </p>
      </div>
    </>
  )
}