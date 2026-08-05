import useSWR from "swr";
import { useRouter } from "next/router";
import ArtPieceDetails from "@/components/ArtPieceDetails";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";

const fetcher = (url) => fetch(url).then((res) => res.json());
const URL = "https://example-apis.vercel.app/api/art";

export default function DetailPage({ favorites, onToggleFavorite }) {
  const { slug } = useRouter().query;

  const { data, error, isLoading } = useSWR(URL, fetcher);
  if (error) return <div>failed to load art piece</div>;
  if (isLoading) return <div>Loading piece now...</div>;

  const piece = data.find((item) => item.slug === slug);
  if (!piece) return <div>Piece not found</div>;

  return (
    <div>
      <h1>Piece overview</h1>
      <Link href={"/gallery"}>Back to gallery...</Link>
      <ArtPieceDetails
        image={piece.imageSource}
        title={piece.name}
        artist={piece.artist}
        year={piece.year}
        genre={piece.genre}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}
