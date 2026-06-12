import products from "./ProductsList"
import { MdShoppingCartCheckout } from "react-icons/md";

type Product = {
    id: number;
    img: string;
    spm: string;
    title: string;
    price: string;
};


type props = {
    addToCart: (product : Product) => void,
    cartItem: any[],
    inCrease: (id : number) => void ,
    deCrease: (id : number) => void
}

function Hero({addToCart , cartItem , inCrease , deCrease }:props ) {
return (
    <div>
        <div>
            <h1 className="text-3xl font-bold">Desserts</h1>
        </div>

        <div className="md:w-166 my-9 grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) =>{
                const inCartItem = cartItem.find((item) => item.product.id === product.id)
                return (
                    <div key={product.id} className="relative">
                        <img className="w-full rounded-md" src={product.img} alt="" />
                        <div className="flex items-center justify-center">
                            {!inCartItem ? (
                                <button onClick={() => addToCart(product)} className="absolute flex items-center text-sm gap-1 cursor-pointer font-medium border border-gray-700 py-1 px-6 bg-white rounded-3xl"><MdShoppingCartCheckout className="text-red-500"/> Add to Cart</button>
                            ) : (
                                <div className="absolute bg-amber-700 text-white flex items-center justify-between gap-7 text-sm cursor-pointer font-medium py-1 px-6 rounded-3xl">
                                    <button onClick={()=> deCrease(product.id)} className="text-[17px] cursor-pointer">-</button>
                                    <span>{inCartItem.quantity}</span>
                                    <button onClick={()=> inCrease(product.id)} className="text-[17px] cursor-pointer">+</button>
                                </div>
                            )}
                        </div>
                        <h4 className="text-gray-500 pt-9 text-[12px]">{product.spm}</h4>
                        <h2 className="text-md font-semibold">{product.title}</h2>
                        <h5 className="text-red-500 font-medium">${product.price}</h5>
                    </div>
                )
            })}
        </div>
    </div>
)
}

export default Hero

