import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
  removeItem,
  updateQuantity
} from '../redux/CartSlice';

function CartItem() {
  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <h2>Your cart is empty!</h2>
      ) : (
        items.map(item => (
          <div className="cart-item" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
              width="120"
              height="120"
            />

            <div>
              <h3>{item.name}</h3>

              <p>Price: ${item.cost}</p>

              <div>
                <button
                  onClick={() =>
                    dispatch(updateQuantity({
                      id: item.id,
                      quantity: Math.max(1, item.quantity - 1)
                    }))
                  }
                >
                  -
                </button>

                <span> {item.quantity} </span>

                <button
                  onClick={() =>
                    dispatch(updateQuantity({
                      id: item.id,
                      quantity: item.quantity + 1
                    }))
                  }
                >
                  +
                </button>
              </div>

              <p>
                Subtotal: ${item.cost * item.quantity}
              </p>

              <button
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>

          </div>
        ))
      )}

      <h2>Total Amount: ${total}</h2>
    </div>
  );
}

export default CartItem;
