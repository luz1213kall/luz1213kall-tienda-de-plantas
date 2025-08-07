// src/components/PlantList.tsx

import React from "react";
import { plants } from "../data/plants";
import PlantCard from "./PlantCard";

const PlantList: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {plants.map((plant) => (
        <PlantCard key={plant.id} plant={plant} />
      ))}
    </div>
  );
};

export default PlantList;
