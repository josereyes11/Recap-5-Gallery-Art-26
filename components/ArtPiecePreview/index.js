import FavoriteButton from "../FavoriteButton";
import Image from "next/image";
import styled from "styled-components";

const StyledCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InfoCard = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const TitleAndArtist = styled.div`
  display: flex;
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
  margin: 0 16px;

  h3,
  p {
    margin: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export default function ArtPiecePreview({
  image,
  title,
  artist,
  slug,
  favorites,
  onToggleFavorite,
  dimensions,
}) {
  //variable to check if favorites array includes the slug already
  const isFavorite = favorites.includes(slug);
  return (
    <StyledCard>
      <Image
        src={image}
        alt={title}
        width={dimensions.width}
        height={dimensions.height}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          borderRadius: "16px",
        }}
      />
      <InfoCard>
        <TitleAndArtist>
          <h3>{title}</h3>
          <p>{artist}</p>
        </TitleAndArtist>
        <FavoriteButton
          isFavorite={isFavorite}
          onToggleFavorite={() => onToggleFavorite(slug)}
        />
      </InfoCard>
    </StyledCard>
  );
}
