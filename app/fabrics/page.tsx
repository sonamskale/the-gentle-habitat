export default function FabricsPage() {
  return (
    <main style={{ padding: "60px" }}>
      <section
        style={{
          background: "rgba(245, 241, 234, 0.1)", // 90% transparent
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          maxWidth: "1050px",
          margin: "0 auto",
          padding: "70px"
        }}
      >

        <h1 style={{ fontSize: "28px", letterSpacing: "2px" }}>
          FABRICS
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "40px" }}>
          The Base Layer of Interior Air Quality.
        </p>

        <p style={{ lineHeight: "1.8", marginBottom: "40px" }}>
          We supply low-emission interior fabrics. Textile surfaces cover large
          portions of a home — windows, seating, cushions and bedroom zones.
          The materials you surround yourself with influence the air you live in.
        </p>

        <h2 style={{ marginBottom: "20px" }}>OUR FABRIC RANGE</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "30px",
            marginBottom: "60px"
          }}
        >
          {[
            [
              "CURTAIN FABRICS",
              "Sun-facing textile systems designed for large window spans."
            ],
            [
              "UPHOLSTERY FABRICS",
              "Seating textiles created for prolonged daily contact."
            ],
            [
              "HEADBOARD UPHOLSTERY FABRICS",
              "Breathing-zone fabrics placed close to where you sleep."
            ],
            [
              "SOFT FURNISHING FABRICS",
              "Materials for cushions, panels and interior textile applications."
            ]
          ].map(([title, text], index) => (
            <div
              key={index}
              style={{
                background: "rgba(255, 255, 255, 0.2)", // 80% transparent
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                padding: "25px",
                border: "1px solid #d6c6b8"
              }}
            >
              <h3 style={{ fontSize: "14px", letterSpacing: "1px" }}>
                {title}
              </h3>
              <p style={{ marginTop: "10px" }}>{text}</p>
            </div>
          ))}
        </div>

        <h2 style={{ marginBottom: "20px" }}>
          WHAT CONVENTIONAL FABRICS CAN LEAD TO
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "30px"
          }}
        >
          {[
            [
              "WATERY OR IRRITATED EYES",
              "Often experienced in rooms with heavily treated synthetic textiles."
            ],
            [
              "HEADACHES & STUFFY ROOM FEELING",
              "Common in enclosed spaces with high synthetic fabric presence."
            ],
            [
              "SKIN RASHES OR ITCHING",
              "May occur with prolonged contact with chemically dyed or treated fabrics."
            ],
            [
              "ALLERGY FLARE-UPS",
              "Triggered by airborne textile residues and synthetic fiber shedding."
            ],
            [
              "BREATHING DISCOMFORT",
              "Increased sensitivity in enclosed rooms with high treated textile load."
            ],
            [
              "MICROFIBER IRRITATION",
              "Microscopic synthetic fibers can circulate in indoor air and irritate throat or airways."
            ]
          ].map(([title, text], index) => (
            <div
              key={index}
              style={{
                background: "rgba(255, 255, 255, 0.2)", // 80% transparent
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                padding: "25px",
                border: "1px solid #d6c6b8"
              }}
            >
              <h3 style={{ fontSize: "13px", letterSpacing: "1px" }}>
                {title}
              </h3>
              <p style={{ marginTop: "10px" }}>{text}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "60px" }}>
          <h2 style={{ marginBottom: "20px" }}>OUR POSITION</h2>

          <p style={{ lineHeight: "1.8" }}>
            We supply fabrics that are lower in VOCs and reduced in unnecessary
            chemical treatments. Designed to support indoor air quality while
            maintaining modern interior aesthetics.
          </p>

          <p style={{ lineHeight: "1.8", marginTop: "20px" }}>
            Interior air quality begins at the material layer.
          </p>
        </div>

      </section>
    </main>
  );
}