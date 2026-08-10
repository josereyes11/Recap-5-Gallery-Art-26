import FavoriteButton from "../FavoriteButton";
import Image from "next/image";
import CommentForm from "../CommentForm";
import Comments from "../Comments";
import ColorPalette from "../ColorPalette";
import styled from "styled-components";

const GradientTitle = styled.h1`
  font-size: 14rem;
  margin: 0 0 40px 30px;
  hyphens: auto;
  overflow-wrap: break-word;
  padding-bottom: 3rem;
  background: linear-gradient(
    ${(props) => props.direction || "to right"},
    ${(props) => props.colors.join(", ")}
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 3rem;
    margin: 0 0 24px 16px;
    padding-bottom: 1rem;
  }
`;

const StyledImageWrapper = styled.div`
  margin: 0 60px;

  @media (max-width: 768px) {
    margin: 0;
    padding: 0 16px;
  }
`;

const StyledDetails = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 600px;
  font-size: small;
  padding: 40px 0 40px 100px;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 24px 16px;
  }
`;
const StyledInfoDetail = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 0;

  @media (max-width: 768px) {
    line-height: 1.2;
  }
`;

const StyledCommentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  width: 100%;
  padding-right: 60px;
  margin-bottom: 200px;

  @media (max-width: 768px) {
    align-items: center;
    padding: 0 16px;
    margin-bottom: 100px;
  }
`;

/* const StyledH3 = styled.div`
  padding-left: 60px;
`; */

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
  dimensions,
}) {
  const isFavorite = favorites.includes(slug);

  return (
    <div>
      <GradientTitle colors={colors} direction={"to right"}>
        {title}
      </GradientTitle>
      <StyledImageWrapper>
        <Image
          src={image}
          alt={title}
          width={dimensions.width}
          height={dimensions.height}
          style={{
            width: "100%",
            height: "auto",
            maxWidth: "1100px",
            borderRadius: "16px",
          }}
        />
      </StyledImageWrapper>
      <StyledDetails>
        <StyledInfoDetail>
          <h3>{title}</h3>
          <p>Artist: {artist}</p>
          <p>Year: {year}</p>
          <p>Genre: {genre}</p>
        </StyledInfoDetail>
        <FavoriteButton
          isFavorite={isFavorite}
          onToggleFavorite={() => onToggleFavorite(slug)}
        />
      </StyledDetails>
      <StyledCommentContainer>
        <CommentForm
          onSubmitComment={(userName, commentText) =>
            onAddComment(slug, userName, commentText)
          }
        />
        <Comments comments={comments} />
      </StyledCommentContainer>
      {/*       <StyledH3>
        <h3>Get the colors</h3>
      </StyledH3>
      <ColorPalette colors={colors} /> */}
    </div>
  );
}
