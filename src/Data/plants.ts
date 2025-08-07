export interface Plant {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const plants: Plant[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    price: 29.99,
    image: "https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=400",
    description: "Planta tropical con hojas grandes y agujereadas, perfecta para interiores luminosos."
  },
  {
    id: 2,
    name: "Ficus Elastica",
    price: 19.99,
    image: "https://images.pexels.com/photos/7084308/pexels-photo-7084308.jpeg?auto=compress&cs=tinysrgb&w=400",
    description: "Árbol del caucho, resistente y de fácil cuidado con hojas brillantes."
  },
  {
    id: 3,
    name: "Calathea Orbifolia",
    price: 24.99,
    image: "https://images.pexels.com/photos/6208087/pexels-photo-6208087.jpeg?auto=compress&cs=tinysrgb&w=400",
    description: "Planta de oración con hojas redondas y patrones únicos, ideal para espacios húmedos."
  },
  {
    id: 4,
    name: "Sansevieria Trifasciata",
    price: 15.99,
    image: "https://images.pexels.com/photos/7084309/pexels-photo-7084309.jpeg?auto=compress&cs=tinysrgb&w=400",
    description: "Lengua de suegra, planta purificadora del aire muy resistente a la sequía."
  }
];

export default plants;