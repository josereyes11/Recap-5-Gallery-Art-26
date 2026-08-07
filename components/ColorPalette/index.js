import styled from "styled-components";

const StyledColorPalette = styled.div`
  display: flex;
  flex-direction: row;
  max-width: 100vw;
  padding-left: 60px;
`;

export default function ColorPalette({ colors }) {
  return (
    <StyledColorPalette>
      {colors.map((color) => (
        <div
          key={color}
          style={{
            backgroundColor: color,
            flex: 1,
            height: "800px",
          }}
        ></div>
      ))}
    </StyledColorPalette>
  );
}
