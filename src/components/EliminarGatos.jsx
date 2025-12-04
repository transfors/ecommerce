import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from "react-toastify"

function EliminarGatos() {
  const location = useLocation()
  const navigate = useNavigate()
  const gato = location.state?.gato

  const [cargando, setCargando] = useState(false)

  const eliminarGato = async () => {
    if (!gato) return

    setCargando(true)
    try {
      const respuesta = await
        fetch(`https://68d6f23ec2a1754b426c4d01.mockapi.io/gatos/${gato.id}`, {
          method: 'DELETE',
        })

      if (!respuesta.ok) {
        throw new Error('Error al eliminar la mascota.')
      }

      toast.success("La mascota fue eliminada correctamente!")

      navigate('/gatos')
      setTimeout(() => {
        window.location.reload()
      }, 1000)

    } catch (error) {
      console.error(error.message)
      toast.error('Hubo un problema al eliminar la mascota.')
    } finally {
      setCargando(false)
    }
  }

  const manejarEliminar = () => {
    const confirmar = window.confirm(
      `¿Estás seguro de que deseas eliminar la mascota "${gato.nombre}"?\n\nEsta acción no se puede deshacer.`
    )

    if (confirmar) {
      eliminarGato()
    }
  }

  return (
    <div className="mx-auto p-2 text-center rounded-3 w-100"
      style={{ maxWidth: "400px" }}>
      <h2 className="fw-bold mb-2 text-primary">Eliminar Mascota (gato)</h2>

      <div className="mb-3 bg-primary-subtle p-3 rounded-2">
        <h5 className="text-danger pb-2 fw-bold">¿Estás seguro de que deseas eliminar esta mascota?</h5>

        <div className="mb-3 p-2 rounded bg-light-subtle">
          {gato.imagen && (
            <img className="card-img-top rounded-4 p-2" src={gato.imagen}
              alt={gato.nombre} />
          )}
          <p className="mt-3 my-1"><strong>Nombre:</strong> {gato.nombre}</p>
          <p className="my-1 px-2"><strong>Descripción:</strong> {gato.descripcion}</p>
          <p className="my-1"><strong>Categoría:</strong> {gato.categoria || 'Sin categoría'}</p>
          <p className="my-1"><strong>Precio:</strong> ${gato.precio}</p>
        </div>

        <div className="bg-danger-subtle">
          <p className="my-1 text-danger fw-bold">
            Esta acción no se puede deshacer.
          </p>
          <p className="text-danger fw-bold pb-2">
            La mascota será eliminada permanentemente.
          </p>
        </div>
      </div>

      <div className="d-flex justify-content-center gap-3">
        <button
          onClick={manejarEliminar}
          disabled={cargando}
          className={`btn fw-semibold rounded-2 ${cargando ? "btn-secondary" : "btn-danger"}`}
        >
          {cargando ? 'Eliminando...' : 'Sí, Eliminar'}
        </button>

        <button
          onClick={() => navigate('/gatos')}
          disabled={cargando}
          className={`btn fw-semibold rounded-2 ${cargando ? "btn-secondary" : "btn-secondary"}`}
        >
          Cancelar
        </button>
      </div>
    </div>
  )

} export default EliminarGatos