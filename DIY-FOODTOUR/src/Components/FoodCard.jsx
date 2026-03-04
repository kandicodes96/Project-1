export default function FoodCard({ name, cuisine, image, onViewMenu }) {
  return (
    <article className="food-card">
      <div className="food-card__imageWrap">
        <img className="food-card__image" src={image} alt={name} />
      </div>

      <div className="food-card__body">
        <h3 className="food-card__title">{name}</h3>
        <p className="food-card__subtitle">{cuisine}</p>

        <button className="food-card__button" onClick={onViewMenu}>
          View Menu
        </button>
      </div>
    </article>
  );
}
