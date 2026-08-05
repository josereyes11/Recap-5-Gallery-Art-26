import ArtPiecePreview from "../ArtPiecePreview";

export default function SpotlightPiece({ artPieces }) {
  const randomIndex = Math.floor(Math.random() * artPieces.length);
  const spotPiece = artPieces[randomIndex];

  return (
    <div>
      <ArtPiecePreview
        image={spotPiece.imageSource}
        artist={spotPiece.artist}
        title={spotPiece.name}
      />
    </div>
  );
}
