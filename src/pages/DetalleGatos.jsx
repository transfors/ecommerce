import { Link, useParams, useLocation } from "react-router-dom"
import DetalleMascota from "../components/DetalleMascota"

const DetalleGatos = () => {
  const { id, nombre } = useParams()
  const location = useLocation()
  const gato = location.state?.gato

  if (!gato) return <DetalleMascota ruta="/gatos" />

  return (
    <>
      <div className="text-center fs-4 mt-4">
        <h2 className="fs-5 fw-bold mb-4 pb-3">Detalles mascota {[id, ": ", nombre]} </h2>
        <div className="container rounded d-block mx-auto px-0 mx-auto">
          <div className="card shadow-sm rounded-3 mascota text-center mx-auto">
            <div key={gato.id} className="card-body bg-info-subtle rounded">
              <img
                className="rounded-4 d-block mx-auto object-fit-cover w-100"
                src={gato.imagen}
                alt={`Imagen de ${gato.nombre}`}
              />
              <div className="mt-3 bg-secondary-subtle rounded pt-3 pb-3">
                <h3 className="card-title fw-bold fs-5">{gato.nombre}</h3>
                <hr />
                <p className="card-text fs-6 px-1"><strong>Descripción: </strong>{gato.descripcion}</p>
                <hr />
                <p className="card-text fs-6 px-1"><strong>Categoría: </strong>{gato.categoria}</p>
                <p className="bg-info-subtle mb-1 p-2 fs-6">
                  <strong>Precio: $ </strong>{gato.precio}
                </p>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link to={`/gatos`}>
              <button className="btn px-5 mt-3 fw-bold fs-6 text-light bg-primary rounded"
                aria-label="Volver al listado de mascotas"
              >
                Ver otras mascotas
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default DetalleGatos