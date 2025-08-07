import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/cartslice";

interface Plant {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  plant: Plant;
}

const PlantCard: React.FC<Props> = ({ plant }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="border rounded-xl p-4 shadow-md bg-white flex flex-col items-center">
      <img src={plant.image} alt={plant.name} className="h-32 object-contain mb-2" />
      <h2 className="text-lg font-semibold">{plant.name}</h2>
      <p className="text-green-600 font-bold">${plant.price.toFixed(2)}</p>
      <button
        onClick={handleAdd}
        className="mt-2 bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 transition"
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export default PlantCard;
