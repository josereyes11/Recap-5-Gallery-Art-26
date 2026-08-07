import FavoriteButton from "../FavoriteButton";
import Image from "next/image";
import CommentForm from "../CommentForm";
import Comments from "../Comments";
import ColorPalette from "../ColorPalette";
import styled from "styled-components";

const StyledDetails = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  width: 600px;
  font-size: small;
  margin: 60px 0;
`;

const StyledInfoDetail = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 0;
`;

const StyledCommentContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  margin: 60px 0;
`;

const StyledH3 = styled.div`
  padding-left: 60px;
`;

const GradientTitle = styled.h3`
  background: red;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
`;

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
      <Image
        src={image}
        alt={title}
        width={dimensions.width}
        height={dimensions.height}
        style={{
          width: "100%",
          height: "auto",
          maxWidth: "1100px",
          margin: "60px",
          borderRadius: "16px",
        }}
      />
      <StyledDetails>
        <StyledInfoDetail>
          <GradientTitle colors={colors} direction={"to right"}>
            {title}
          </GradientTitle>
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
          onSubmitComment={(commentText) => onAddComment(slug, commentText)}
        />
        <Comments comments={comments} />
      </StyledCommentContainer>
      <StyledH3>
        <h3>Get the colors</h3>
      </StyledH3>
      <ColorPalette colors={colors} />
    </div>
  );
}
