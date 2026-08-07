import SpotlightPiece from "./components/Spotlight";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

test("fetch + show artpiece image, title and artist name", () => {
  const testPiece = [
    {
      slug: "test-slug",
      name: "Test name title",
      artist: "Test Artist",
      imageSource: "https://example.jpg",
    },
  ];

  //render test component in virtual testing DOM
  render(
    <SpotlightPiece
      artPieces={testPiece}
      favorites={[]}
      onToggleFavorite={() => {}}
    />
  );

  //picking one property from the object (in this case the 'name' to validate if the object is rendered)
  const titleArtPiece = screen.getByText("Test name title");
  expect(titleArtPiece).toBeInTheDocument();
});
