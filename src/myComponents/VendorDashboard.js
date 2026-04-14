import React, { useState } from "react";

const VendorDashboard = () => {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add Product
  const addProduct = () => {
    if (!form.name || !form.price || !form.image) {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      ...form,
    };

    setProducts([...products, newProduct]);
    setForm({ name: "", price: "", image: "" });
  };

  // Delete Product
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="vendor-page">

      {/* Header */}
      <div className="header text-center">
        <h1>🧑‍💼 Vendor Panel</h1>
        <p>Add and manage your products</p>
      </div>

      <div className="container py-4">

        {/* Add Product Form */}
        <div className="card p-4 shadow mb-4">
          <h4 className="mb-3">➕ Add Product</h4>

          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Product Name"
              />
            </div>

            <div className="col-md-3">
              <input
                type="text"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="form-control"
                placeholder="Price (₹)"
              />
            </div>

            <div className="col-md-5">
              <input
                type="text"
                name="image"
                value={form.image}
                onChange={handleChange}
                className="form-control"
                placeholder="Image URL"
              />
            </div>
          </div>

          <button
            className="btn btn-warning mt-3 w-100"
            onClick={addProduct}
          >
            Add Product
          </button>
        </div>

        {/* Product List */}
        <div className="row g-4">
          {products.length === 0 ? (
            <p className="text-center">No products added yet</p>
          ) : (
            products.map((product) => (
              <div className="col-md-3" key={product.id}>
                <div className="card product-card shadow h-100">

                  <div className="img-box">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="card-body text-center">
                    <h6>{product.name}</h6>
                    <h5 className="text-success">{product.price}</h5>

                    <button
                      className="btn btn-danger w-100"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete ❌
                    </button>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>

      </div>

      {/* Styles */}
      <style>
        {`
          .vendor-page {
            min-height: 100vh;
            background: linear-gradient(135deg, #fff3cd, #ffe066);
          }

          .header {
            background: #ffc107;
            padding: 25px;
            text-align: center;
          }

          .product-card {
            border-radius: 12px;
            overflow: hidden;
          }

          .img-box {
            height: 150px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #fff8e1;
          }

          .img-box img {
            max-height: 100%;
            max-width: 100%;
            object-fit: contain;
          }
        `}
      </style>

    </div>
  );
};

export default VendorDashboard;