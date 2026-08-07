import styled from "styled-components";

const StyledColorPalette = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  margin-left: 60px;
`;

export default function ColorPalette({ colors }) {
  return (
    <StyledColorPalette>
      {colors.map((color) => (
        <div
          key={color}
          style={{
            backgroundColor: color,
            width: "100%",
            height: "800px",
          }}
        ></div>
      ))}
    </StyledColorPalette>
  );
}
