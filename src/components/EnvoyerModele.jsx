// C'est le composant que tu vas utiliser pour TOUTES les photos du site
// Tu ne touches plus jamais à <img>, tu utilises toujours <PhotoSBL />

export default function PhotoSBL({ src, alt = "SBL de Luxe", ratio = "3 / 4", radius = "16px" }) {
  return (
    <div style={{
      width: '100%',
      aspectRatio: ratio,
      overflow: 'hidden',
      borderRadius: radius,
      background: '#1A1A1A',
      position: 'relative'
    }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',      // Ne déforme JAMAIS
          objectPosition: 'top center', // Garde toujours la tête
          display: 'block'
        }}
      />
    </div>
  );
}
