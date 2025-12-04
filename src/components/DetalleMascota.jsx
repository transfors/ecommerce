import { Link } from "react-router-dom";

export default function DetalleMascota({ ruta = "/" }) {
  return (
    <div className="text-center">
      <p className="fs-5 fw-bold text-center">No se pudo cargar la mascota</p>
      <Link to={ruta}
        className="btn px-5 fs-5 fw-bold bg-success-subtle rounded">
        Mostrar otras mascotas
      </Link>
    </div>
  )
}
