import ArtPiecePreview from "../ArtPiecePreview";
import Link from "next/link";
import styled from "styled-components";

export const GalleryGrid = styled.ul`
  column-count: 2;
  column-gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0 40px;
  margin-bottom: 200px;

  @media (max-width: 768px) {
    column-count: 1;
    padding: 0 16px;
  }
`;

export const GalleryItem = styled.li`
  break-inside: avoid;
  margin-bottom: 8px;

  a {
    display: block;
    text-decoration: none;
    color: inherit;
    font-size: small;
  }
`;

export default function ArtPieces({ pieces, favorites, onToggleFavorite }) {
  return (
    <GalleryGrid>
      {pieces.map((piece) => (
        <GalleryItem key={piece.slug}>
          <Link href={`/gallery/${piece.slug}`}>
            <ArtPiecePreview
              image={piece.imageSource}
              artist={piece.artist}
              title={piece.name}
              slug={piece.slug}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              dimensions={piece.dimensions}
            />
          </Link>
        </GalleryItem>
      ))}
    </GalleryGrid>
  );
}
