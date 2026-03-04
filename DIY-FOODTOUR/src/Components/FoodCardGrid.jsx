import FoodCard from "./FoodCard";
import bangkokstreetImg from "../assets/bangkokstreet.jpeg";
import baogogoImg from "../assets/Baogogo.jpeg";
import kaboblandImg from "../assets/kabobland.jpg";

const vendors = [
  { id: 1, name: "Emilio's Tacos and Tequila", cuisine: "Mexican", image: null },
  { id: 2, name: "Pelicana Chicken Atlanta", cuisine: "Korean", image: null },
  { id: 3, name: "The Food Shoppe", cuisine: "Creole", image: null },
  { id: 4, name: "Spice House Midtown", cuisine: "Caribbean", image: null },
  { id: 5, name: "Grits and Eggs Breakfast Kitchen", cuisine: "Breakfast", image: null },
  { id: 6, name: "Bangkok Street Food", cuisine: "Thai", image: bangkokstreetImg },
  { id: 7, name: "Ike's Cafe and Grill", cuisine: "West African", image: null },
  { id: 8, name: "Bao gogo", cuisine: "Chinese", image: baogogoImg },
  { id: 9, name: "Kabob Land", cuisine: "Persian", image: kaboblandImg },
  { id: 10, name: "The Peach Cobbler Factory ATL", cuisine: "Desserts", image: null }
];

export default function FoodCardGrid() {
  return (
    <section className="food-grid">
      {vendors.map((v) => (
        <FoodCard
          key={v.id}
          name={v.name}
          cuisine={v.cuisine}
          image={v.image}
          onViewMenu={() => alert(`Viewing menu for ${v.name}`)}
        />
      ))}
    </section>
  );
}
