import React, { useContext } from 'react'
import { CartContext } from '../Context/Cart'

const Cart = () => {

    const cart = useContext(CartContext);
    const total = cart.items.reduce((a,b) => a + b.price, 0);

  return (
    <div className='cart-container'>
        <h2>Cart</h2>
                {cart && cart.items.map((item) => (
                    <li>
                        {item.name} - ${item.price}
                    </li>
                ))}
        <h4>Total: ${total}</h4>
    </div>
  )
}

export default Cart