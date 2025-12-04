import { useNavigate } from "react-router-dom"
import { useCartContext } from "../context/CartContext"
import { useAuthContext } from "../context/AuthContext"
import { useProducts } from "../context/GatosContext"
import { useEffect, useState } from "react"
import GatoItem from "../components/GatoItem"
import ScrollToTop from "../components/ScrollToTop"

export default function Gatos() {
    const { gatos, cargando, error } = useProducts()
    const { addToCart } = useCartContext()
    const { esAdmin } = useAuthContext()
    const navigate = useNavigate()

    const [busqueda, setBusqueda] = useState("")
    const [paginaActual, setPaginaActual] = useState(1)

    useEffect(() => {
        document.title = "e-commerce Transfor | Gatos"
        const updateMetaTag = (name, content, attribute = "name") => {
            let meta = document.querySelector(`meta[${attribute}="${name}"]`)
            if (!meta) {
                meta = document.createElement("meta")
                meta.setAttribute(attribute, name)
                document.head.appendChild(meta)
            }
            meta.setAttribute("content", content)
        }

        updateMetaTag("description", "Adopción de gatos, cuidados y tienda Transfor.")
        updateMetaTag("keywords", "gatos, adopción, mascotas, tienda de mascotas, Transfor")
        updateMetaTag("author", "@Transfor")
        updateMetaTag("robots", "index, follow")

        updateMetaTag("og:title", "e-commerce Transfor | Gatos", "property")
        updateMetaTag("og:description", "Explora gatos disponibles para adopción.")
        updateMetaTag("og:type", "website", "property")

        updateMetaTag(
            "og:image",
            "https://react-js-project-plum.vercel.app/og-image.jpg",
            "property"
        )

        updateMetaTag("og:url", window.location.href, "property")

    }, [])

    const gatosPorPagina = 5

    const manejarEliminar = (gato) => {
        navigate('/eliminar-gatos', { state: { gato } })
    }

    const manejarEditar = (gato) => {
        navigate('/formulario-gatos', { state: { gato } })
    }

    const gatosFiltrados = gatos.filter(
        (gato) =>
            gato.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            (gato.categoria &&
                gato.categoria.toLowerCase().includes(busqueda.toLowerCase()))
    )

    const indiceUltimoGato = paginaActual * gatosPorPagina
    const indicePrimerGato = indiceUltimoGato - gatosPorPagina
    const gatosActuales = gatosFiltrados.slice(indicePrimerGato, indiceUltimoGato)

    const totalPaginas = Math.ceil(gatosFiltrados.length / gatosPorPagina)
    const cambiarPagina = (numeroPagina) => setPaginaActual(numeroPagina)

    const manejarBusqueda = (e) => {
        setBusqueda(e.target.value)
        setPaginaActual(1)
    }

    if (cargando) return <p>Cargando mascotas...</p>
    if (error) return <p>{error}</p>

    return (
        <>
            <ScrollToTop trigger={paginaActual} />
            <div className="col-md d-flex flex-column align-items-center text-center">
                <label htmlFor="buscar" className="form-label fs-5 fw-bold mb-2">Buscar mascota</label>
                <input
                    type="text"
                    id="buscar"
                    name="buscar"
                    placeholder="Buscar mascotas por nombre o categoría..."
                    aria-label="Buscar mascotas por nombre o categoría"
                    className="form-control rounded d-flex flex-wrap justify-content-center mb-3 gap-4 list-unstyled p-2"
                    style={{ maxWidth: "350px" }}
                    value={busqueda}
                    onChange={manejarBusqueda}
                />
                {busqueda && (
                    <small className="text-muted mt-1">
                        Mostrando {gatosFiltrados.length} de {gatos.length} gatos
                    </small>
                )}
            </div>
            <h4 className="text-center bg-info-subtle fs-5 fw-bold mb-4 p-3 text-danger">
                LAS MASCOTAS ESTAN EN ADOPCION RESPONSABLE, EL COSTO ES SIMBOLICO PARA LA REALIZACION DE ESTE PROYECTO
            </h4>
            <ul className="d-flex flex-wrap justify-content-center text-center gap-4 list-unstyled p-0">
                {gatosActuales.map((gato) => (
                    <GatoItem
                        key={gato.id}
                        gato={gato}
                        esAdmin={esAdmin}
                        onEditar={() => manejarEditar(gato)}
                        onEliminar={() => manejarEliminar(gato)}
                        onAddToCart={() => addToCart(gato)}
                    />
                ))}
            </ul>
            {gatosFiltrados.length > gatosPorPagina && (
                <div className="d-flex flex-wrap justify-content-center my-4 px-4 overflow-auto gap-2">
                    {Array.from({ length: totalPaginas }, (_, index) => (
                        <button
                            key={index + 1}
                            aria-label={`Ir a la página ${index + 1}`}
                            className={`btn mx-1 ${paginaActual === index + 1 ? "btn-primary rounded" : "btn-outline-primary rounded"} btn-sm`}
                            onClick={() => cambiarPagina(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            )}
            {gatosFiltrados.length > 0 && (
                <div className="text-center text-muted mt-2">
                    <small>
                        Mostrando {gatosActuales.length} gatos
                        (página {paginaActual} de {totalPaginas})
                    </small>
                </div>
            )}
        </>
    )
}

