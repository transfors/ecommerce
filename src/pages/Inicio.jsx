function Inicio() {
  return (
    <div className="container d-flex flex-column align-items-center">
      <div className="w-100" style={{ maxWidth: "700px" }}>
        <h1 className="fw-bold text-primary display-5 fs-2 text-center">Mascotas Transfor</h1>
        <p className="fs-5 mb-4 text-center">Adopción responsable de animales</p>  
        <div className="ratio ratio-16x9 mb-4">
          <video
            className="rounded-5"
            src="videos/Video_Gatos.mp4"
            preload="none"
            controls
            autoPlay
            loop
            muted
            aria-label="Video sobre gatos disponibles para adopción"
          >
            Tu navegador no soporta la reproducción de video.
          </video>
        </div>
        <div className="fs-6 lh-lg px-3 px-md-0 text-center" aria-label="Información sobre adopción responsable">
          Adoptar un gato es darle un hogar lleno de amor y cuidado. Antes de traer un compañero peludo a tu vida, 
          asegúrate de poder brindarle atención, cariño y un ambiente seguro. 
          <hr /> La adopción responsable salva vidas y ayuda a construir un mundo más compasivo para nuestros amigos felinos. Brindarles amor ayuda a su bienestar.      
        </div>
      </div>
    </div>
  )
}

export default Inicio
