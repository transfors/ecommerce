function Footer() {
  
  const añoActual = new Date().getFullYear()

  return (    
    <footer
      className="text-center mt-4 p-3 rounded shadow-sm mb-0"
      style={{
        background: "linear-gradient(90deg, #e3f2fd 0%, #bbdefb 100%)",
        color: "#1565c0",
      }}
      role="contentinfo"
    >
      &copy; {añoActual} - Adopciones Transfor - Todos los derechos reservados
    </footer>
  )
}

export default Footer
