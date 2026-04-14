import React from "react";

const recipes = [
  {
    id: 1,
    title: "Paneer Butter Masala",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    description: "Creamy and rich North Indian curry.",
  },
  {
    id: 2,
    title: "Veg Biryani",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    description: "Aromatic rice dish with vegetables.",
  },
  {
    id: 3,
    title: "Masala Dosa",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4",
    description: "Crispy dosa with spicy potato filling.",
  },
];

const Dashboard = ({ onSelectRecipe }) => {
  return (
    <div className="container py-5">
      
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">
          🍽 Krishna's Recipe Book
        </h1>
        <p className="text-muted">
          Discover delicious recipes curated just for you
        </p>
      </div>

      {/* Cards */}
      <div className="row g-4">
        {recipes.map((recipe) => (
          <div className="col-md-4" key={recipe.id}>
            <div className="card h-100 shadow-sm border-0 recipe-card">
              
              <img
                src={recipe.image}
                className="card-img-top"
                alt={recipe.title}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">
                  {recipe.title}
                </h5>
                <p className="card-text text-muted">
                  {recipe.description}
                </p>

                <button
                  className="btn btn-outline-primary mt-auto"
                  onClick={() => onSelectRecipe(recipe)}
                >
                  View Recipe →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Custom Styling */}
      <style>
        {`
          .recipe-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border-radius: 15px;
            overflow: hidden;
          }

          .recipe-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          }

          .card-img-top {
            border-top-left-radius: 15px;
            border-top-right-radius: 15px;
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;