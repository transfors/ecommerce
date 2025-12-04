import { createContext, useContext, useState, useEffect } from "react"

export const CartContext = createContext()

export function CartProvider({ children }) {

    const [cart, setCart] = useState([])
    const [cargaCompleta, setCargaCompleta] = useState(false)

    useEffect(() => {
        const cartSaved = localStorage.getItem("cart")
        if (cartSaved) {
            setCart(JSON.parse(cartSaved))
        }
        setCargaCompleta(true)
    }, [])

    useEffect(() => {
        if (cargaCompleta) {
            localStorage.setItem("cart", JSON.stringify(cart))
        }
    }, [cart, cargaCompleta])

    // Agregar al carrito
    const addToCart = (gato) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.nombre === gato.nombre)
            if (existingItem) {
                return prevCart.map((item) =>
                    item.nombre === gato.nombre
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            } else {
                return [...prevCart, { ...gato, quantity: 1 }]
            }
        })
    }

    const clearCart = () => {
        setCart([])
        localStorage.removeItem("cart")
    }

    // Eliminar items del carrito
    const removeFromCart = (indexToRemove) => {
        setCart((prevCart) =>
            prevCart
                .map((item, index) =>
                    index === indexToRemove
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        )
    }

    // Calcular total
    const total = cart.reduce((acc, item) => acc + item.precio * item.quantity, 0).toFixed(2)
        
    const decreaseFromCart = (id) => {
        setCart(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        )
    }

    const value = {
        cart,
        addToCart,
        clearCart,
        removeFromCart,
        decreaseFromCart,
        total
    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export function useCartContext() {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error("useCartContext debe usarse dentro de CartProvider")
    }
    return context
}