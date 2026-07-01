import React from 'react'
import Button from './Button'

function Cart({ cart, addToCart, decreaseCart, removeCart }) {
    const totalPrice = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity
    }, 0)
    return (
        <div
            className="
                    h-screen
                bg-zinc-900
        text-white
        p-5
        overflow-y-auto
        shadow-2xl
        "
        >


            <h1 className="
            text-3xl
            font-bold
            mb-10
                        ">
                🛒 Your Cart
            </h1>




            {
                cart.length === 0 ? (

                    <h2 className="text-gray-400">
                        Cart is empty
                    </h2>

                ) : (

                    cart.map((item) => {

                        return (

                            <div
                                key={item.id}
                                className="
                bg-zinc-800
                p-2 
                rounded-xl
                mb-4
                "
                            >


                                <h2 className="
                font-bold
                text-xl 
                text-center
                ">
                                    {item.title}
                                </h2>


                                <p className="
                text-green-400
                text-center
                ">
                                    ₹ {item.price}
                                </p>



                                <div className="
                flex
                items-center
                justify-between
                m-4
                ">

                                    <Button className="bg-red-500 px-4 py-2 rounded-lg" text="-" onClick={() => {
                                        decreaseCart(item)
                                    }} />


                                    <span className="text-xl">
                                        {item.quantity}
                                    </span>

                                    <Button className="bg-green-500 px-4 py-2 rounded-lg" text="+" onClick={() => removeCart(item)} />

                                    <Button className="bg-red-500 px-4 py-2 rounded-lg" text="Remove" onClick={() => removeCart(item)} />
                                </div>

                            </div>


                        )

                    })

                )
            }
            <div className="
bg-zinc-800
p-5
rounded-xl
mt-5
">

                <h1 className="text-2xl">
                    Total:
                </h1>

                <h2 className="text-3xl text-green-400">
                    ₹ {totalPrice}
                </h2>

            </div>

        </div>
    )
}

export default Cart