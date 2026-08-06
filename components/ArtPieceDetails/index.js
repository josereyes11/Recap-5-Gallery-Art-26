import FavoriteButton from "../FavoriteButton";
import Image from "next/image";

export default function ArtPieceDetails({
  image,
  title,
  artist,
  year,
  genre,
  favorites,
  onToggleFavorite,
  slug,
}) {
  const isFavorite = favorites.includes(slug);

  return (
    <div>
      <FavoriteButton
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(slug)}
      />
      <div style={{ position: "relative", width: "300px", height: "300px" }}>
        <Image src={image} alt={title} fill style={{ objectFit: "cover" }} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>Artist: {artist}</p>
        <p>Year: {year}</p>
        <p>Genre: {genre}</p>
      </div>
    </div>
  );
}
