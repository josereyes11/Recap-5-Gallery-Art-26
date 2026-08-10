import { useMemo } from "react";
import Image from "next/image";
import styled from "styled-components";
import FavoriteButton from "../FavoriteButton";
import Link from "next/link";

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  height: 100vh;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  grid-column: 1 / span 3;
  height: 100vh;
  overflow: hidden;

  @media (max-width: 768px) {
    grid-column: 1;
    height: 80vh;
  }
`;

const ExhibitText = styled.h1`
  position: absolute;
  bottom: 140px;
  right: 20px;
  margin: 0;
  text-align: right;
  color: white;
  font-size: 160px;
  mix-blend-mode: overlay;

  @media (max-width: 768px) {
    font-size: 48px;
    bottom: 20px;
    right: 10px;
  }
`;

const InfoColumn = styled.div`
  grid-column: 4;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 16px;
  line-height: 0;
  font-size: small;
  a,
  a:visited,
  a:link {
    text-decoration: none;
    color: #421010;
    width: 100%;
  }

  h3 {
    hyphens: auto;
    overflow-wrap: break-word;
    line-height: 1.2;
  }

  @media (max-width: 768px) {
    grid-column: 1;
    height: auto;
    padding: 24px 16px;
  }
`;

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
    <HeroGrid>
      <ImageContainer>
        <Link href={`/gallery/${spotPiece.slug}`}>
          <Image
            src={spotPiece.imageSource}
            alt={spotPiece.name}
            fill
            style={{ objectFit: "cover" }}
          />
        </Link>
        <ExhibitText>EXHIBIT B</ExhibitText>
      </ImageContainer>
      <InfoColumn>
        <FavoriteButton
          isFavorite={favorites.includes(spotPiece.slug)}
          onToggleFavorite={() => onToggleFavorite(spotPiece.slug)}
        />
        <Link href={`/gallery/${spotPiece.slug}`}>
          <h3>{spotPiece.name}</h3>
          <p>{spotPiece.artist}</p>
        </Link>
      </InfoColumn>
    </HeroGrid>
  );
}
