import React from "react";
import Header from "./components/Header";
import PlantList from "./components/PlantList";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-green-50">
      <Header />
      <main className="p-6">
        <PlantList />
      </main>
    </div>
  );
};

export default App;
