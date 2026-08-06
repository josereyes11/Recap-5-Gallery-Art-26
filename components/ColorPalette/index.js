export default function ColorPalette({ colors }) {
  return (
    <div className="color-palette-container">
      {colors.map((color) => (
        <div
          key={color}
          style={{
            backgroundColor: color,
            width: "64px",
            height: "64px",
            borderRadius: "50%",
          }}
        ></div>
      ))}
    </div>
  );
}
