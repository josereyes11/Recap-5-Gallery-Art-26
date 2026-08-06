import { useState, useEffect } from "react";
import ArtPiecePreview from "../ArtPiecePreview";

export default function SpotlightPiece({
  artPieces,
  favorites,
  onToggleFavorite,
}) {
  const [spotPiece, setSpotPiece] = useState(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * artPieces.length);
    setSpotPiece(artPieces[randomIndex]);
  }, [artPieces]);

  if (!spotPiece) return null;

  return (
    <div>
      <ArtPiecePreview
        image={spotPiece.imageSource}
        artist={spotPiece.artist}
        title={spotPiece.name}
        slug={spotPiece.slug}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
