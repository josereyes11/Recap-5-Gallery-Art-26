import ArtPiecePreview from "../ArtPiecePreview";

export default function SpotlightPiece({
  artPieces,
  favorites,
  onToggleFavorite,
}) {
  const randomIndex = Math.floor(Math.random() * artPieces.length);
  const spotPiece = artPieces[randomIndex];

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
