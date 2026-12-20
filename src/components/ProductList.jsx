import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';

const products = [
{ id: 1, name: 'Aloe Vera', category: 'Succulents', cost: 15, image: '[https://images.unsplash.com/photo-1509423350716-97f9360b4e09](https://images.unsplash.com/photo-1509423350716-97f9360b4e09)' },
{ id: 2, name: 'Jade Plant', category: 'Succulents', cost: 20, image: '[https://images.unsplash.com/photo-1501004318641-b39e6451bec6](https://images.unsplash.com/photo-1501004318641-b39e6451bec6)' },
{ id: 3, name: 'Echeveria', category: 'Succulents', cost: 18, image: '[https://images.unsplash.com/photo-1459411552884-841db9b3cc2a](https://images.unsplash.com/photo-1459411552884-841db9b3cc2a)' },
{ id: 4, name: 'Rose', category: 'Flowering Plants', cost: 25, image: '[https://images.unsplash.com/photo-1494972308805-463bc619d34e](https://images.unsplash.com/photo-1494972308805-463bc619d34e)' },
{ id: 5, name: 'Hibiscus', category: 'Flowering Plants', cost: 22, image: '[https://images.unsplash.com/photo-1490750967868-88aa4486c946](https://images.unsplash.com/photo-1490750967868-88aa4486c946)' },
{ id: 6, name: 'Orchid', category: 'Flowering Plants', cost: 30, image: '[https://images.unsplash.com/photo-1566907225472-69a8e4b2d9c8](https://images.unsplash.com/photo-1566907225472-69a8e4b2d9c8)' },
{ id: 7, name: 'Snake Plant', category: 'Indoor Plants', cost: 28, image: '[https://images.unsplash.com/photo-1593691509543-c55fb32e5cee](https://images.unsplash.com/photo-1593691509543-c55fb32e5cee)' },
{ id: 8, name: 'Peace Lily', category: 'Indoor Plants', cost: 24, image: '[https:](https://images.unsplash.com/photo-1593691509543-c55fb32e5cee)r;[//images.unsplash.com/photo-1593691509543-c55fb32e5cee](https://images.unsplash.com/photo-1593691509543-c55fb32e5cee)' },
{ id: 9, name: 'Money Plant', category: 'Indoor Plants', cost: 16, image: '[https://images.unsplash.com/photo-1501004318641-b39e6451bec6](https://images.unsplash.com/photo-1501004318641-b39e6451bec6)' }
];

function ProductList() {
const dispatch = useDispatch();

const categories = [...new Set(products.map(p => p.category))];

return (
\<div style={{ padding: '20px' }}>
\<h1>Our Plants\</h1>

```
  {categories.map(category => (
    <section key={category}>
      <h2>{category}</h2>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        {products
          .filter(product => product.category === category)
          .map(product => (
            <div key={product.id} style={{
              border: '1px solid #ddd',
              padding: '15px',
              width: '200px'
            }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              />

              <h3>{product.name}</h3>
              <p>Price: ${product.cost}</p>

              <button
                onClick={() => dispatch(addItem(product))}
              >
                Add to Cart
              </button>
            </div>
          ))}
      </div>
    </section>
  ))}
</div>
```

);
}

export default ProductList;
