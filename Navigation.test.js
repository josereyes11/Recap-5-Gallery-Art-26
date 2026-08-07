import Navigation from "./components/Navigation";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

test("renders navigation elements for spotlight, gallery, favorites", () => {
  render(<Navigation />);

  const spotlightLink = screen.getByRole("link", { name: /spotlight/i });
  const galleryLink = screen.getByRole("link", { name: /gallery/i });
  const favoriteLink = screen.getByRole("link", { name: /favorites/i });

  expect(spotlightLink).toBeInTheDocument();
  expect(galleryLink).toBeInTheDocument();
  expect(favoriteLink).toBeInTheDocument();
});
