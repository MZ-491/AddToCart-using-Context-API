import React, { useContext } from 'react'
import { CartContext } from '../Context/Cart';

const Item = (props) => {

    const cart = useContext(CartContext);

  return (
    <div className='item-container'>
        <h2>{props.name}</h2>
        <h4>${props.price}</h4>
        <button onClick={() => {
            cart.setitems([...cart.items, 
                {
                    name : props.name,
                    price : props.price
                },
            ])
        }}>Add To Cart</button>
    </div>
  )
}

export default Item;