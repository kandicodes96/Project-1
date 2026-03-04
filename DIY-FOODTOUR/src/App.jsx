import "./App.css";
import FoodCardGrid from "./Components/FoodCardGrid";

export default function App() {
  return (
    <div className="page">
      <h1 className="page__title">DIY Food Tour</h1>
      <h2 className="page__subtitle">Discover and create your own culinary adventures 🍜</h2>

      <FoodCardGrid />
    </div>
  );
}
