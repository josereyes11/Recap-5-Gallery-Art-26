import HeartIcon from "@/assets/heart.svg";

export default function FavoriteButton({ isFavorite, onToggleFavorite }) {
  return (
    <button onClick={onToggleFavorite}>
      <HeartIcon
        fill={isFavorite ? "#B20931" : "transparent"}
        stroke="#B20931"
        width="24"
        height="24"
      />
    </button>
  );
}
