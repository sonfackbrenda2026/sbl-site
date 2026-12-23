export default function PhotoSBL({ src, alt = "SBL de Luxe", ratio = "3 / 4", radius = "16px" }) {
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: ratio,
        overflow: "hidden",
        borderRadius: radius,
        background: "#111",
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top center",
          display: "block",
        }}
      />
    </div>
  );
}
