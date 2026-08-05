export default function ArtPieceDetails({ image, title, artist, year, genre }) {
  return (
    <div>
      <img
        src={image}
        alt={title}
        style={{ width: "300px", height: "auto", objectFit: "cover" }}
      />
      <div>
        <h3>{title}</h3>
        <p>Artist: {artist}</p>
        <p>Year: {year}</p>
        <p>Genre: {genre}</p>
      </div>
    </div>
  );
}
