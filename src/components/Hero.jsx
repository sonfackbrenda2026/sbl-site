import PhotoSBL from "./PhotoSBL";

export default function Hero() {
  return (
    <section style={{ background: "black", color: "white", padding: "28px 16px 32px", textAlign: "center" }}>
      <p style={{ color: "#C08A3E", letterSpacing: "3px", fontSize: "12px", fontWeight: "800", margin: 0 }}>
        ✦ SANS STRESS ✦
      </p>

      <h1 style={{ fontSize: "30px", lineHeight: "1.2", fontWeight: "900", margin: "12px 0 8px" }}>
        L'élégance <span style={{ color: "#C08A3E" }}>au bout des doigts</span>
      </h1>

      <p style={{ color: "#BBB", fontSize: "14px", margin: "0 0 20px" }}>
        Robes, ensembles, sur-mesure. Fait main à Nkongsamba.
      </p>

      <div style={{ maxWidth: "380px", margin: "0 auto" }}>
        <PhotoSBL src="/images/robe-doree.jpg" ratio="4 / 5" radius="22px" />
      </div>

      </div>
    </section>
  );
}
