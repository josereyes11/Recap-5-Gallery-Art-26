import useSWR from "swr";
import { useRouter } from "next/router";
import ArtPieceDetails from "@/components/ArtPieceDetails";
import Link from "next/link";
import styled from "styled-components";
import ArrowLeft from "@/assets/arrow--left.svg";

const StyledBackContainer = styled.div`
  display: flex;
  flex-direction: row;
  padding: 32px;
  width: max-content;
  height: max-content;
  z-index: 10;
  position: relative;

  @media (max-width: 768px) {
    padding-top: 48px;
    padding-left: 16px;
  }
`;

const StyledBack = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background-color: #fbf4f4;
  padding: 24px;
  border-radius: 8px;
  text-decoration: none;
  color: #421010;
  transition:
    background-color 0.25s ease,
    transform 0.25s ease;

  &:hover {
    background-color: #caaaaa;
    color: #421010;
    transform: translateY(-2px);
  }
`;

const fetcher = (url) => fetch(url).then((res) => res.json());
const URL = "https://example-apis.vercel.app/api/art";

export default function DetailPage({
  favorites,
  onToggleFavorite,
  comments,
  onAddComment,
  colors,
}) {
  const { slug } = useRouter().query;

  const { data, error, isLoading } = useSWR(URL, fetcher);
  if (error) return <div>failed to load art piece</div>;
  if (isLoading) return <div>Loading piece now...</div>;

  const piece = data.find((item) => item.slug === slug);
  if (!piece) return <div>Piece not found</div>;

  // filter out comments to display only ones that belong to each piece.
  const pieceComments = comments.filter((comment) => comment.slug === slug);

  return (
    <div>
      <StyledBackContainer>
        <StyledBack href={"/gallery"}>
          <ArrowLeft width="32" height="32" fill="currentColor" />
          Back to gallery
        </StyledBack>
      </StyledBackContainer>
      <ArtPieceDetails
        image={piece.imageSource}
        title={piece.name}
        artist={piece.artist}
        year={piece.year}
        genre={piece.genre}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        comments={pieceComments}
        onAddComment={onAddComment}
        slug={slug}
        colors={piece.colors}
        dimensions={piece.dimensions}
      />
    </div>
  );
}
