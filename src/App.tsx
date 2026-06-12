import { useState } from "react"
import Cart from "./components/Cart/Cart"
import Hero from "./components/Hero/Hero"
import OrderConfirm from "./components/OrderConfirm/OrderConfirm";





function App() {

const [cartItem, setCartItem] = useState<any[]>([]);
const [orderConfirm , setOrderConfirm] = useState(false);

  const addToCart = (product: any) => {
    setCartItem((prev) =>{
      const exist = prev.find((item) => item.id === product.id)
      if(exist){
        return prev
      }else {
        return [...prev , {product , quantity: 1}]
      }
    })
  }

  const inCrease = (productId: any) => {
    setCartItem((prev) => 
      prev.map((item) => 
        item.product.id === productId ? {...item , quantity : item.quantity + 1 } : item
      )
    )
  }

  const deCrease = (productId: any) => {
    setCartItem((prev) => (
      prev.map((item) => (
        item.product.id === productId ? {...item , quantity : item.quantity - 1} : item
      )).filter((item) => item.quantity > 0)
    ))
  }

  const deleteItem = (id : number) => {
    setCartItem((prev) => 
      prev.filter((item) => item.product.id !== id)
    )
  }

  const Reset = () =>{
    setCartItem([]);
    setOrderConfirm(false);
  }

  return (
    <div className="bg-zinc-100  py-13">
      <div className="container mx-auto  flex flex-col md:flex-row gap-6">
        <Hero addToCart={addToCart} cartItem={cartItem} inCrease={inCrease} deCrease={deCrease}/>
        <Cart cartItem={cartItem} deleteItem={deleteItem} setOrderConfirm={setOrderConfirm}/>
        {orderConfirm && <OrderConfirm cartItem={cartItem} Reset={Reset}/>}
      </div>
    </div>
  )
}

export default App
