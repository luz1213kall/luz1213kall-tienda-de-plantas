
import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../Redux/store";

const Header: React.FC = () => {
  const items = useSelector((state: RootState) => state.cart.items);

  return (
    <header className="bg-green-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Tienda de Plantas</h1>
      <div className="text-lg">
        🛒 Carrito: <span className="font-semibold">{items.length}</span>
      </div>
    </header>
  );
};

export default Header;
