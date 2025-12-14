import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const ProductCard = () => {
  const products = [
    {
      name: "Wireless Headphones",
      price: 79.99,
      qty: 15,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      name: "Smart Watch",
      price: 199.99,
      qty: 8,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      name: "Laptop Stand",
      price: 45.5,
      qty: 23,
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    },
  ];

  const {addToCart} = useContext(CartContext)

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Product List</h2>

      <div className="row g-4">
        {products.map((product, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={index}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>

                <p className="card-text mb-1">
                  💲 Price: <strong>${product.price}</strong>
                </p>

                <p className="card-text">
                  📦 Stock: <strong>{product.qty}</strong>
                </p>

                <button
                onClick={()=>addToCart(product)}
                className="btn btn-primary mt-auto">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
