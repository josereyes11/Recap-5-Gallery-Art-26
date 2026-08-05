import FavoriteButton from "../FavoriteButton";

export default function ArtPiecePreview({
  image,
  title,
  artist,
  slug,
  favorites,
  onToggleFavorite,
}) {
  //variable to check if favorites array includes the slug already
  const isFavorite = favorites.includes(slug);
  return (
    <div>
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(slug)}
      />
      <img
        src={image}
        alt={title}
        style={{ width: "300px", height: "auto", objectFit: "cover" }}
      />
      <div>
        <h3>{title}</h3>
        <p>{artist}</p>
      </div>
    </div>
  );
}
