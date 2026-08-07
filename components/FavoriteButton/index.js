import HeartIcon from "@/assets/heart.svg";
import styled from "styled-components";

export default function FavoriteButton({ isFavorite, onToggleFavorite }) {
  function handleClickPropagation(event) {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite();
  }

  const StyledFavoriteButton = styled.button`
    background-color: transparent;
    border-radius: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    justify-content: center;
    align-items: center;
  `;

  return (
    <StyledFavoriteButton onClick={handleClickPropagation}>
      <HeartIcon
        fill={isFavorite ? "#B20931" : "transparent"}
        stroke="#B20931"
        width="24"
        height="24"
      />
    </StyledFavoriteButton>
  );
}
