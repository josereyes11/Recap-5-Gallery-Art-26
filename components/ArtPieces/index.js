import ArtPiecePreview from "../ArtPiecePreview";
import Link from "next/link";

export default function ArtPieces({ pieces, favorites, onToggleFavorite }) {
  return (
    <ul>
      {pieces.map((piece) => (
        <li key={piece.slug}>
          <Link href={`/gallery/${piece.slug}`}>
            <ArtPiecePreview
              image={piece.imageSource}
              artist={piece.artist}
              title={piece.name}
              slug={piece.slug}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
