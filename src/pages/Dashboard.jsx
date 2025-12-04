import { useAuthContext } from '../context/AuthContext'
import { useLogout } from "../hooks/useLogout"
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { usuario} = useAuthContext()
  const tokenActual = localStorage.getItem('authToken')
  const handleLogout = useLogout();

  return (
    <div>
      <h3 className="fw-bold text-primary mb-4 text-center pb-2">Dashboard Administrativo</h3>
      <div className="bg-light-subtle p-4 fs-7 rounded">
        <p><strong>Sesión iniciada como: </strong> {usuario.nombre}</p>
        <div className="bg-secondary-subtle fs-7 mt-3 mb-3 p-2 rounded"
        >
          <strong>Token de autenticación:</strong>
          <br />
          <code className="text-danger-subtle">{tokenActual}</code>
        </div>

        <h4 className="fw-bold text-primary mb-4 text-center border-bottom pb-2">Acciones:</h4>
        <div className="d-flex col-12 flex-wrap gap-3 justify-content-between rounded-3">
          <Link className="text-decoration-none d-flex flex-wrap bg-success text-light p-2 rounded"
            to="/formulario-gatos"
          >
            Agregar Mascota
          </Link>
          <Link className="text-decoration-none d-flex flex-wrap bg-success text-light p-2 rounded"
            to="/gatos"
          >
            Editar/Eliminar todas las Mascotas
          </Link>
        </div>
        <hr></hr>
        <button className="text-decoration-none bg-danger border border-none text-light p-2 rounded-3"
          onClick={handleLogout}
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  )
}