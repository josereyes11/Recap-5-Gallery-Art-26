import ArtPiecePreview from "../ArtPiecePreview";
import { useMemo } from "react";

export default function SpotlightPiece({
  artPieces,
  favorites,
  onToggleFavorite,
}) {
  const spotPiece = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * artPieces.length);
    return artPieces[randomIndex];
  }, [artPieces]);

  return (
    <div>
      <ArtPiecePreview
        image={spotPiece.imageSource}
        artist={spotPiece.artist}
        title={spotPiece.name}
        slug={spotPiece.slug}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        dimensions={spotPiece.dimensions}
      />
    </div>
  );
}
