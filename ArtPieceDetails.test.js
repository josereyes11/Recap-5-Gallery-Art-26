import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ArtPieceDetails from "./components/ArtPieceDetails";

test("renders all art piece details such as (title, artist, year, genre)", () => {
  const testPiece = {
    image: "https://example.com/image.jpg",
    title: "test title",
    artist: "test artist",
    year: "2026",
    genre: "test genre",
    slug: "test-slug",
  };

  render(
    <ArtPieceDetails
      image={testPiece.image}
      title={testPiece.title}
      artist={testPiece.artist}
      year={testPiece.year}
      genre={testPiece.genre}
      slug={testPiece.slug}
      favorites={[]}
      comments={[]}
      colors={[]}
      onToggleFavorite={() => {}}
      onAddComment={() => {}}
    />
  );

  const testTitle = screen.getByText("test title");
  const testArtist = screen.getByText("test artist");
  const testYear = screen.getByText("2026");
  const testGenre = screen.getByText("test genre");

  expect(testTitle).toBeInTheDocument();
  expect(testArtist).toBeInTheDocument();
  expect(testYear).toBeInTheDocument();
  expect(testGenre).toBeInTheDocument();
});
