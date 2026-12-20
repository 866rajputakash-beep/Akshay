import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice';

const products = [
  // Succulents
  { id: 1, name: 'Aloe Vera', category: 'Succulents', cost: 15, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09' },
  { id: 2, name: 'Jade Plant', category: 'Succulents', cost: 20, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
  { id: 3, name: 'Echeveria', category: 'Succulents', cost: 18, image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a' },
  { id: 4, name: 'Haworthia', category: 'Succulents', cost: 22, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09' },
  { id: 5, name: 'Sedum', category: 'Succulents', cost: 17, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
  { id: 6, name: 'Cactus', category: 'Succulents', cost: 25, image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a' },

  // Flowering Plants
  { id: 7, name: 'Rose', category: 'Flowering Plants', cost: 25, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946' },
  { id: 8, name: 'Hibiscus', category: 'Flowering Plants', cost: 22, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946' },
  { id: 9, name: 'Orchid', category: 'Flowering Plants', cost: 30, image: 'https://images.unsplash.com/photo-1566907225472-69a8e4b2d9c8' },
  { id: 10, name: 'Sunflower', category: 'Flowering Plants', cost: 19, image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8' },
  { id: 11, name: 'Tulip', category: 'Flowering Plants', cost: 21, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946' },
  { id: 12, name: 'Lily', category: 'Flowering Plants', cost: 27, image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946' },

  // Indoor Plants
  { id: 13, name: 'Snake Plant', category: 'Indoor Plants', cost: 28, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee' },
  { id: 14, name: 'Peace Lily', category: 'Indoor Plants', cost: 24, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
  { id: 15, name: 'Money Plant', category: 'Indoor Plants', cost: 16, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
  { id: 16, name: 'Spider Plant', category: 'Indoor Plants', cost: 20, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee' },
  { id: 17, name: 'Rubber Plant', category: 'Indoor Plants', cost: 32, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6' },
  { id: 18, name: 'Areca Palm', category: 'Indoor Plants', cost: 35, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee' }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const categories = [
    ...new Set(products.map(product => product.category))
  ];

  return (
    <div style={{ padding: '30px' }}>

      <h1 style={{ textAlign: 'center' }}>
        Our Plants Collection
      </h1>

      {categories.map(category => (

        <section key={category} style={{ marginBottom: '40px' }}>

          <h2>{category}</h2>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px'
          }}>

            {products
              .filter(product => product.category === category)
              .map(product => {

                const isAdded = cartItems.some(
                  item => item.id === product.id
                );

                return (

                  <div
                    key={product.id}
                    style={{
                      width: '220px',
                      padding: '15px',
                      border: '1px solid #ddd',
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '170px',
                        objectFit: 'cover'
                      }}
                    />

                    <h3>{product.name}</h3>

                    <p>Price: ${product.cost}</p>

                    <button
                      disabled={isAdded}
                      onClick={() => dispatch(addItem(product))}
                      style={{
                        padding: '10px 15px',
                        backgroundColor: isAdded ? 'gray' : 'green',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>

                  </div>

                );
              })}

          </div>

        </section>

      ))}

    </div>
  );
}

export default ProductList;
