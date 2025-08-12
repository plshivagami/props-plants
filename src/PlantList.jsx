import React from "react";

export default function PlantList({ plants, addToCart }) {
  return (
    <div className="plant-list">
      <h2>PlantList</h2>

      <ul>
        {plants.map((plant) => (
          <li className="plant-item" key={plants.id}>
            {plant.image}
            {plant.name}
            <button onClick={() => addToCart(plant)}>Add to Cart </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
