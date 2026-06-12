

type props = {
    cartItem: any[],
    deleteItem: (id : number) => void,
    setOrderConfirm: React.Dispatch<React.SetStateAction<boolean>>
}

function Cart({cartItem , deleteItem , setOrderConfirm}: props) {
    const totalOrder = cartItem.reduce((acc , item) => acc + Number(item.product.price) * item.quantity , 0).toFixed(2)
    const totalItem = cartItem.reduce((acc , item) => acc + item.quantity , 0)
return (
    <div className="bg-white rounded-md md:w-77 p-4 h-fit">
        <div>
            <h1 className="text-2xl font-bold text-red-500">Your Cart ({totalItem})</h1>
        </div>
        <div>
            {cartItem.length === 0 ? (
                <div className="flex items-center justify-center flex-col gap-6">
                    <img src="./images/illustration-empty-cart.svg" alt="" />
                    <p className="text-[hsl(12,20%,44%)] text-sm font-medium">Your added items will appear here</p>
                </div>
            ) : (
                <div className="py-2">
                    {cartItem.map((item)=> (
                        <div key={item.product.id} className="border-b border-gray-300 py-3 flex justify-between">
                            <div>
                                <h2 className="font-semibold text-sm ">{item.product.title}</h2>
                                <h5 className="text-red-500 text-xs font-bold flex items-center gap-2">{item.quantity}x <span className="text-gray-400 font-medium text-sm"> @ ${item.product.price * item.quantity}</span></h5>
                            </div>
                            <img onClick={()=> deleteItem(item.product.id)} className="border-gray-500 cursor-pointer" src="./images/icon-remove-item.svg" alt="" />
                        </div>
                    ))}
                </div>
            )}
        </div>
        <div>
            {cartItem.length > 0 && (
                <div>
                    <div className="flex justify-between">
                        <p className="text-gray-500 text-sm ">Order Total</p>
                        <h1 className="text-2xl font-bold">${totalOrder}</h1>
                    </div>
                    <button onClick={()=> setOrderConfirm(true)} className="w-full cursor-pointer mt-5 bg-amber-800 text-white font-medium py-3 rounded-3xl">Confirm Order</button>
                </div>
            )} 
        </div>
    </div>
)
}

export default Cart
