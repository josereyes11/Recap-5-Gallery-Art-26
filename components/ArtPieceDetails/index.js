import FavoriteButton from "../FavoriteButton";
import Image from "next/image";
import CommentForm from "../CommentForm";
import Comments from "../Comments";
import ColorPalette from "../ColorPalette";

export default function ArtPieceDetails({
  image,
  title,
  artist,
  year,
  genre,
  favorites,
  onToggleFavorite,
  slug,
  comments,
  onAddComment,
  colors,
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
      <ColorPalette colors={colors} />
      <CommentForm
        onSubmitComment={(commentText) => onAddComment(slug, commentText)}
      />
      <Comments comments={comments} />
    </div>
  );
}
