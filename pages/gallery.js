import useSWR from "swr";
import ArtPieces from "@/components/ArtPieces";

//installed SWR to fetch data

const fetcher = (url) => fetch(url).then((res) => res.json());
const URL = "https://example-apis.vercel.app/api/art";

export default function GalleryPage({ onToggleFavorite, favorites }) {
  const { data, error, isLoading } = useSWR(URL, fetcher);

  //error handling
  if (error) return <div>failed to load art pieces</div>;
  if (isLoading) return <div>Loading gallery now...</div>;

  return (
    <div>
      <h1>Explore the Gallery</h1>
      <ArtPieces
        onToggleFavorite={onToggleFavorite}
        favorites={favorites}
        pieces={data}
      />
    </div>
  );
}
