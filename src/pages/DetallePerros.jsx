import { Link, useParams, useLocation } from "react-router-dom"
import DetalleMascota from "../components/DetalleMascota"

const DetallePerros = () => {
  const { id, nombre } = useParams()
  const location = useLocation()
  const perro = location.state?.perro

  if (!perro) return <DetalleMascota ruta="/perros" />

  return (
    <>    
      <h2 
      className="text-center fs-4 fw-bold mb-4">Detalles mascota { [id,": ", nombre] } </h2>
      <div className="container rounded">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm rounded-3">
              <div key={perro.id} className="card-body bg-info-subtle rounded">
                <img
                  src={perro.imagen}
                  className="card-img-top img-fluid rounded mascota"
                  alt={perro.nombre}
                />
                <div className="mt-3 text-center bg-secondary-subtle rounded pt-3 pb-3">
                  <h3 className="card-title fw-bold fs-5">{perro.nombre}</h3>
                  <p className="card-text fs-5">{perro.descripcion}</p>
                  <p className="text-muted fw-bold bg-info-subtle fs-5">
                    $ {perro.precio}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <Link to={`/perros`}>
            <button className="btn px-5 fs-6 text-light bg-primary rounded"
            aria-label="Volver a la lista de perros"
            >
              Ver otras mascotas
            </button>
          </Link>
        </div>
      </div>
    </>
  )
}

export default DetallePerros