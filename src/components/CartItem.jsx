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

  const handleIncrease = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      }));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <div style={{
      padding: '30px',
      maxWidth: '1000px',
      margin: 'auto'
    }}>

      <h1 style={{ textAlign: 'center' }}>
        Shopping Cart
      </h1>

      {items.length === 0 ? (

        <div style={{ textAlign: 'center' }}>
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful plants to your cart.</p>
        </div>

      ) : (

        <div>

          {items.map(item => (

            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '25px',
                padding: '20px',
                marginBottom: '15px',
                border: '1px solid #ddd',
                borderRadius: '10px'
              }}
            >

              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '130px',
                  height: '130px',
                  objectFit: 'cover',
                  borderRadius: '8px'
                }}
              />

              <div style={{ flex: 1 }}>

                <h2>{item.name}</h2>

                <p>Price: ${item.cost}</p>

                <p>
                  Quantity: {item.quantity}
                </p>

                <div style={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center'
                }}>

                  <button
                    onClick={() => handleDecrease(item)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => handleIncrease(item)}
                  >
                    +
                  </button>

                </div>

                <h3>
                  Subtotal: ${item.cost * item.quantity}
                </h3>

                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    backgroundColor: 'red',
                    color: 'white',
                    padding: '8px 15px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          <div style={{
            textAlign: 'right',
            padding: '20px'
          }}>

            <h2>
              Total Amount: ${total}
            </h2>

          </div>

        </div>

      )}

    </div>
  );
}

export default CartItem;
