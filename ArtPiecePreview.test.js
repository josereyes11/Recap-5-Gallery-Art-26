import ArtPiecePreview from "./components/ArtPiecePreview";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

test("renders a test slug, image, title and name of an art piece", () => {
  const testSlug = "test-slug";
  const testTitle = "test title";
  const testArtist = "test artist";
  const testImage = "https://example.com/image.jpg";

  render(
    <ArtPiecePreview
      image={testImage}
      artist={testArtist}
      title={testTitle}
      slug={testSlug}
      favorites={[]}
      onToggleFavorite={() => {}}
    />
  );
  const artSlug = screen.getByText("test-slug");
  const artTitle = screen.getByText("test title");
  const artArtist = screen.getByText("test artist");

  expect(artSlug).toBeInTheDocument();
  expect(artTitle).toBeInTheDocument();
  expect(artArtist).toBeInTheDocument();
});
