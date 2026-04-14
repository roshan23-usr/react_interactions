import React from "react";

const RecipeDetail = () => {
  return (
    <div className="container py-5">
      
      {/* Title Section */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary">🍛 Veg Biryani</h1>
        <p className="text-muted">
          A flavorful and aromatic Indian rice dish loaded with vegetables and spices.
        </p>
      </div>

      {/* Image */}
      <div className="text-center mb-4">
        <img
          src="https://images.unsplash.com/photo-1589302168068-964664d93dc0"
          alt="Biryani"
          className="img-fluid rounded shadow"
          style={{ maxHeight: "400px", objectFit: "cover", width: "100%" }}
        />
      </div>

      <div className="row">
        
        {/* Ingredients */}
        <div className="col-md-5 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4 className="text-success fw-bold mb-3">📝 Ingredients</h4>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">2 cups basmati rice</li>
                <li className="list-group-item">1 cup mixed vegetables</li>
                <li className="list-group-item">1 onion (sliced)</li>
                <li className="list-group-item">2 tomatoes (chopped)</li>
                <li className="list-group-item">2 tbsp biryani masala</li>
                <li className="list-group-item">1/2 cup yogurt</li>
                <li className="list-group-item">Whole spices (bay leaf, cloves)</li>
                <li className="list-group-item">Salt & oil as needed</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="col-md-7 mb-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h4 className="text-danger fw-bold mb-3">👨‍🍳 Instructions</h4>
              <ol className="list-group list-group-numbered">
                <li className="list-group-item">
                  Wash and soak basmati rice for 20 minutes.
                </li>
                <li className="list-group-item">
                  Heat oil, add whole spices and sauté onions until golden.
                </li>
                <li className="list-group-item">
                  Add tomatoes and cook until soft.
                </li>
                <li className="list-group-item">
                  Add vegetables, yogurt, and biryani masala. Cook for 5–7 mins.
                </li>
                <li className="list-group-item">
                  Add soaked rice and water. Cook until rice is done.
                </li>
                <li className="list-group-item">
                  Garnish with coriander and serve hot.
                </li>
              </ol>
            </div>
          </div>
        </div>

      </div>

      {/* Footer / Extra Info */}
      <div className="text-center mt-4">
        <span className="badge bg-primary p-2 me-2">⏱ 45 mins</span>
        <span className="badge bg-success p-2 me-2">🍽 3 Servings</span>
        <span className="badge bg-warning text-dark p-2">🔥 Medium</span>
      </div>

    </div>
  );
};

export default RecipeDetail;