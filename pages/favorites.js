import useSWR from "swr";
import ArtPieces from "@/components/ArtPieces";

const fetcher = (url) => fetch(url).then((res) => res.json());
const URL = "https://example-apis.vercel.app/api/art";

export default function FavoritesPage({ onToggleFavorite, favorites }) {
  const { data, error, isLoading } = useSWR(URL, fetcher);

  if (error) return <div>failed to load favorite art pieces</div>;
  if (isLoading) return <div>Loading favorite pieces now...</div>;

  const filteredPieces = data.filter((piece) => favorites.includes(piece.slug));

  return (
    <div>
      <h1>Favorite pieces</h1>
      {filteredPieces.length === 0 ? (
        <div className="message-of-emptiness-container">
          <p className="message-of-emptiness">
            Your favorite page is empty, mark your favorite pieces!
          </p>
        </div>
      ) : (
        <ArtPieces
          onToggleFavorite={onToggleFavorite}
          favorites={favorites}
          pieces={filteredPieces}
        />
      )}
    </div>
  );
}
