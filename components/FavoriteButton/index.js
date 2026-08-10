import HeartIcon from "@/assets/heart.svg";
import styled from "styled-components";

const StyledFavoriteButton = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  outline: none;
  border: none;
  appearance: none;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  background-color: ${(props) => (props.$isFavorite ? "#B20931" : "#e5d7d7")};
`;

export default function FavoriteButton({ isFavorite, onToggleFavorite }) {
  function handleClickPropagation(event) {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite();
  }

  return (
    <StyledFavoriteButton
      $isFavorite={isFavorite}
      onClick={handleClickPropagation}
    >
      <HeartIcon
        fill={isFavorite ? "#ffffff" : "#ffffff"}
        stroke={isFavorite ? "#ffffff" : "#ffffff"}
        width="24"
        height="24"
      />
    </StyledFavoriteButton>
  );
}
