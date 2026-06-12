
type props = {
    cartItem: any [],
    Reset:() => void,
}

function OrderConfirm({cartItem , Reset}:props) {
    const totalOrder = cartItem.reduce((acc , item) => acc + (item.product.price * item.quantity),0)
return (
    <div className="bg-black/50 fixed inset-0 flex items-center justify-center">
        <div className="bg-white w-full max-w-md rounded-lg p-8 max-h-[90vh] overflow-y-auto">
            <img src="./images/icon-order-confirmed.svg" alt="" />
            <h1 className="pt-4 text-3xl font-bold">OrderConfirmed</h1>
            <p className="text-sm text-gray-600">We hope you enjoy your food!</p>
            <div>
                {cartItem.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between border-b py-4">
                        <div className="flex items-center gap-4">
                            <img className="w-12 h-12 rounded" src={item.product.img} alt="" />
                            <div>
                                <p className="font-bold text-sm truncate w-32">{item.product.title}</p>
                                <p className="text-red-500 font-bold">{item.quantity}x <span>{item.product.price}</span></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between items-center mt-4">
                <p className="text-gray-600">order Total</p>
                <p className="text-2xl font-bold">${totalOrder.toFixed(2)}</p>
            </div>
            <button onClick={Reset} className="w-full cursor-pointer bg-amber-800 text-white py-3 rounded-3xl font-semibold mt-6">Start New Order</button>
        </div>
    </div>
)
}

export default OrderConfirm
