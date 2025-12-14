import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  if (cart.length === 0) {
    return <h3 className="text-center mt-5">Cart is empty 🛒</h3>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Cart</h2>

      {cart.map((item, index) => (
        <div
          key={index}
          className="card mb-3 shadow-sm"
          style={{ maxWidth: "540px" }}
        >
          <div className="row g-0 align-items-center">
            <div className="col-md-4">
              <img
                src={item.image}
                className="img-fluid rounded-start"
                alt={item.name}
              />
            </div>

            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">
                  Price: <strong>${item.price}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
