import { useCartContext } from "../context/CartContext"
import { useAuthContext } from "../context/AuthContext"

export const useLogout = () => {
  const { clearCart } = useCartContext()
  const { cerrarSesion } = useAuthContext()

  const handleLogout = () => {
    clearCart()
    cerrarSesion()
  }

  return handleLogout
}
