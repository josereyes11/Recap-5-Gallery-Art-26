import FavoriteButton from "../FavoriteButton";
import Image from "next/image";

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
      <div style={{ position: "relative", width: "300px", height: "300px" }}>
        <Image src={image} alt={title} fill style={{ objectFit: "cover" }} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{artist}</p>
      </div>
    </div>
  );
}
