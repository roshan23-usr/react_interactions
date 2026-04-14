import React from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹2,999",
    image:
      "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572447_sd.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹4,499",
    image:
      "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: "₹1,299",
    image:
      "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: "₹1,999",
    image:
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=600&q=80",
  },
];

const Ecommercedash = () => {
  return (
    <div className="full-page">

      {/* Header */}
      <div className="header text-center text-dark">
        <h1 className="fw-bold">🛒 Chaitanya Store</h1>
        <p className="fw-semibold">Best Deals | Top Gadgets</p>
      </div>

      {/* Products */}
      <div className="container-fluid py-4">
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-lg-3 col-md-6" key={product.id}>
              <div className="card product-card h-100 shadow">

                <div className="img-box">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                  />
                </div>

                <div className="card-body text-center d-flex flex-column">
                  <h5 className="fw-bold">{product.name}</h5>
                  <h4 className="price">{product.price}</h4>

                  <div className="mt-auto">
                    <button className="btn btn-dark w-100 mb-2">
                      Buy Now
                    </button>
                    <button className="btn btn-outline-dark w-100">
                      Add to Cart
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
      <style>
        {`
          .full-page {
            min-height: 100vh;
            background: linear-gradient(135deg, #fff3cd, #ffe066);
          }

          .header {
            padding: 30px;
            background: #ffc107;
          }

          .product-card {
            border-radius: 15px;
            transition: 0.3s;
            overflow: hidden;
            background: #fff;
          }

          .product-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          }

          .img-box {
            height: 200px;
            display: flex;
            justify-content: center;
            align-items: center;
            background: #fff8e1;
            padding: 10px;
          }

          .img-box img {
            max-height: 100%;
            max-width: 100%;
            object-fit: contain;
          }

          .price {
            color: #ff9800;
            font-weight: bold;
          }
        `}
      </style>

    </div>
  );
};

export default Ecommercedash;