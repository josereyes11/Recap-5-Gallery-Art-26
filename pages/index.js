import useSWR from "swr";
import SpotlightPiece from "@/components/Spotlight";

//installed SWR to fetch data

const fetcher = (url) => fetch(url).then((res) => res.json());
const URL = "https://example-apis.vercel.app/api/art";

export default function SpotlightPage({ favorites, onToggleFavorite }) {
  const { data, error, isLoading } = useSWR(URL, fetcher);

  //error handling
  if (error) return <div>failed to load art piece</div>;
  if (isLoading) return <div>Loading spotlight piece now...</div>;

  return (
    <div>
      <SpotlightPiece
        favorites={favorites}
        artPieces={data}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}

{
  /* <h1>Spotlight piece</h1> */
}
