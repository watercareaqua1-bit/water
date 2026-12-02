"use client";
import Link from "next/link";

const WA_NUMBER = "918328907088";

function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ─── DATA (FROM PDF CATALOGUE) ───────────────────────────────────────────────

const AQUAGRAND_HOME_PRODUCTS = [
  {
    id: "ag-1",
    name: "Dr. Aquagrand Mineral Charge (Blue)",
    technology: "Mineral Charge Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹18,900.00",
    badge: "Mineral Charge",
    color: "#0a4f7a",
    accent: "#00b4d8",
    image: "/aquagrand-1.webp",
    features: [
      "Mineral Charge Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
  {
    id: "ag-2",
    name: "Dr. Aquagrand Active Copper (Black & Orange)",
    technology: "Patented Active Copper Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹18,900.00",
    badge: "Active Copper",
    color: "#b5541a",
    accent: "#e07830",
    image: "/aquagrand-2.jpg",
    features: [
      "Patented Active Copper Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
  {
    id: "ag-3",
    name: "Dr. Aquagrand Active Copper Pro (Black & Copper)",
    technology: "Patented Active Copper Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹21,500.00",
    badge: "Premium Copper",
    color: "#1a1a1a",
    accent: "#c9a84c",
    image: "/aquagrand-3.jpg",
    features: [
      "Patented Active Copper Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
  {
    id: "ag-4",
    name: "Dr. Aquagrand Mineral Charge Pro (White & Blue)",
    technology: "Mineral Charge Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹21,500.00",
    badge: "Popular",
    color: "#0077b6",
    accent: "#48cae4",
    image: "/aquagrand-4.webp",
    features: [
      "Mineral Charge Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
  {
    id: "ag-5",
    name: "Dr. Aquagrand Alkaline Pro (White & Green)",
    technology: "Patented Alkaline Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹21,500.00",
    badge: "Alkaline",
    color: "#2d6a4f",
    accent: "#74c69d",
    image: "/aquagrand-5.jpg",
    features: [
      "Patented Alkaline Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
  {
    id: "ag-6",
    name: "Dr. Aquagrand Active Copper Elite",
    technology: "Patented Active Copper Technology",
    purification: "RO + UV + TA",
    storage: "10 Liters",
    tds: "Up to 2,000 ppm",
    price: "₹21,500.00",
    badge: "New",
    color: "#7b2d00",
    accent: "#e07830",
    image: "/aquagrand-6.jpg",
    features: [
      "Patented Active Copper Technology",
      "RO Purification & UV Led",
      "Taste Adjuster",
      "Works even at Zero Water Pressure",
      "For Multiple Sources of Water",
    ],
  },
];

const COMMERCIAL_PRODUCTS = [
  {
    id: "comm-1",
    name: "Commercial R.O. Plant (25–30 LPH)",
    roCapacity: "25–30 Ltr./Hr.",
    roFinish: "Premium White",
    filtration: "5 Stage Filtration",
    roPrice: "₹34,880/-",
    priceNote: "Incl. of all Taxes",
    uvCapacity: "60–80 Ltr./Hr.",
    uvPrice: "₹14,500/-",
    forUse: "Small offices, clinics, shops",
    image: "/Commercial-RO-Plant–25–30-LPH.png",
    features: [
      "5 Stage Filtration",
      "RO Plant: 25–30 Ltr./Hr. Premium White (M.R.P.: ₹34,880/-)",
      "UV Plant Option: 60–80 Ltr./Hr. (M.R.P.: ₹14,500/-)",
      "Incl. of all Taxes",
    ],
  },
  {
    id: "comm-2",
    name: "Commercial R.O. Plant (50–55 LPH)",
    roCapacity: "50–55 Ltr./Hr.",
    roFinish: "Premium White",
    filtration: "5 Stage Filtration",
    roPrice: "₹44,880/-",
    priceNote: "Incl. of all Taxes",
    uvCapacity: "100–120 Ltr./Hr.",
    uvPrice: "₹22,500/-",
    forUse: "Restaurants, medium offices",
    image: "/commercial-ro-50-55.png",
    features: [
      "5 Stage Filtration",
      "RO Plant: 50–55 Ltr./Hr. Premium White (M.R.P.: ₹44,880/-)",
      "UV Plant Option: 100–120 Ltr./Hr. (M.R.P.: ₹22,500/-)",
      "Incl. of all Taxes",
    ],
  },
  {
    id: "comm-3",
    name: "Commercial R.O. Plant (100–110 LPH)",
    roCapacity: "100–110 Ltr./Hr.",
    roFinish: "Premium White",
    filtration: "5 Stage Filtration",
    roPrice: "₹95,000/-",
    priceNote: "Incl. of all Taxes",
    uvCapacity: "200–220 Ltr./Hr.",
    uvPrice: "₹34,500/-",
    forUse: "Hotels, hospitals, schools",
    image: "/commercial-ro-100-110.png",
    features: [
      "5 Stage Filtration (CTO / GAC / PPF)",
      "RO Plant: 100–110 Ltr./Hr. Premium White (M.R.P.: ₹95,000/-)",
      "UV Plant Option: 200–220 Ltr./Hr. (M.R.P.: ₹34,500/-)",
      "Incl. of all Taxes",
    ],
  },
];

const INDUSTRIAL_PRODUCTS = [
  {
    id: "ind-1",
    name: "250 LPH Plant",
    price: "₹1,05,000/-",
    note: "+ GST",
    forUse: "Small industries, hostels",
    image: "/industrial-250-lph.jpg",
    specs: [
      { label: "SS Skid 202", qty: "1" },
      { label: "High Pressure Pump - LUB LCR-2/11", qty: "1" },
      { label: "Raw Water Pump - CRI", qty: "1" },
      { label: "LCM RO Panel - Deluxe Pro", qty: "1" },
      { label: "LCM Dosing Pump", qty: "1" },
      { label: "LCM Solenoid Valve", qty: "1" },
      { label: "Low Pressure Switch - IND", qty: "1" },
      { label: "LCM Vessel 1248", qty: "1" },
      { label: "LCM Multiport Valve 25MB T", qty: "1" },
      { label: "Vacuum Breaker", qty: "1" },
      { label: '20" Big Blue Jumbo Housing V/T', qty: "1" },
      { label: '20" 4.5" PP Filter', qty: "1" },
      { label: "LCM Pressure Tube 4040-FRP", qty: "1" },
      { label: "LCM Rota Meter 50-500 LPH", qty: "2" },
      { label: "LCM Pressure Gauge - 21 KG", qty: "2" },
      { label: "LCM Pressure Gauge - 7 KG", qty: "1" },
      { label: "Sand Media", qty: "80 KG" },
      { label: "Carbon Media", qty: "15 KG" },
      { label: "UPVC Pipe Fitting", qty: "1 Set" },
    ],
  },
  {
    id: "ind-2",
    name: "500 LPH Plant",
    price: "₹1,45,000/-",
    note: "+ GST",
    forUse: "Medium industries, factories",
    image: "/industrial-500-lph.jpg",
    specs: [
      { label: "SS Skid 202", qty: "1" },
      { label: "High Pressure Pump - LUBI/LCR-2/15", qty: "1" },
      { label: "Raw Water Pump - CRI", qty: "1" },
      { label: "LCM RO Panel - Deluxe Pro", qty: "1" },
      { label: "LCM Dosing Pump", qty: "1" },
      { label: "LCM Solenoid Valve", qty: "1" },
      { label: "Low Pressure Switch - IND", qty: "1" },
      { label: "High Pressure Switch - IND", qty: "1" },
      { label: "LCM Vessel 1054", qty: "2" },
      { label: "LCM Multiport Valve 25NB T", qty: "2" },
      { label: "Vacuum Breaker", qty: "1" },
      { label: '20" Big Blue Jumbo Housing V/T', qty: "1" },
      { label: '20" 4.5" PP Filter', qty: "1" },
      { label: "LCM Pressure Tube 4040-FRP", qty: "2" },
      { label: "LCM Rota Meter 120-1200 LPH", qty: "2" },
      { label: "LCM Pressure Gauge - 21 KG", qty: "2" },
      { label: "LCM Pressure Gauge - 7 KG", qty: "1" },
      { label: "Sand Media", qty: "120 KG" },
      { label: "Carbon Media", qty: "26 KG" },
      { label: "UPVC Pipe Fitting", qty: "1 Set" },
    ],
  },
  {
    id: "ind-3",
    name: "1000 LPH Plant",
    price: "₹1,95,000/-",
    note: "+ GST",
    forUse: "Large industries, townships",
    image: "/industrial-1000-lph.webp",
    specs: [
      { label: "SS Skid 202", qty: "1" },
      { label: "High Pressure Pump - LUBI/LCR-2/18", qty: "1" },
      { label: "Raw Water Pump - CRI", qty: "1" },
      { label: "LCM RO Panel - Premium Pro", qty: "1" },
      { label: "LCM Dosing Pump", qty: "1" },
      { label: "LCM Solenoid Valve", qty: "1" },
      { label: "Low Pressure Switch - IND", qty: "1" },
      { label: "High Pressure Switch - IND", qty: "1" },
      { label: "LCM Vessel 1354", qty: "2" },
      { label: "LCM Multiport Valve 25NB T", qty: "2" },
      { label: "Vacuum Breaker", qty: "1" },
      { label: '20" Big Blue Jumbo Housing V/T', qty: "2" },
      { label: '20" 4.5" PP Filter', qty: "2" },
      { label: "LCM Pressure Tube 4040-FRP", qty: "4" },
      { label: "LCM Rota Meter 240-2400 LPH", qty: "2" },
      { label: "LCM Pressure Gauge - 21 KG", qty: "2" },
      { label: "LCM Pressure Gauge - 7 KG", qty: "1" },
      { label: "Sand Media", qty: "160 KG" },
      { label: "Carbon Media", qty: "50 KG" },
      { label: "UPVC Pipe Fitting", qty: "1 Set" },
    ],
  },
  {
    id: "ind-4",
    name: "2000 LPH Plant",
    price: "₹3,05,000/-",
    note: "+ GST",
    forUse: "Very large industries, municipal",
    image: "/industrial-2000-lph.webp",
    specs: [
      { label: "SS Skid 202", qty: "1" },
      { label: "High Pressure Pump - LUBI LCR-4/19", qty: "1" },
      { label: "Raw Water Pump - LUBI MDH-14H", qty: "1" },
      { label: "LCM RO Panel - 1-3 A9", qty: "1" },
      { label: "LCM Dosing Pump", qty: "1" },
      { label: "LCM Solenoid Valve", qty: "1" },
      { label: "Low Pressure Switch - Danfoss", qty: "1" },
      { label: "High Pressure Switch - Danfoss", qty: "1" },
      { label: "LCM Vessel 1665", qty: "2" },
      { label: "LCM Multiport Valve 40NB 1", qty: "2" },
      { label: "Vacuum Breaker", qty: "1" },
      { label: '20" Big Blue Jumbo Housing V 1.5"', qty: "2" },
      { label: '20" 4.5" PP Filter', qty: "2" },
      { label: "LCM Pressure Tube Side Port FRP 8080", qty: "1" },
      { label: "LCM Rota Meter 600-6000 LPH", qty: "1" },
      { label: "LCM Rota Meter 360-3600 LPH", qty: "1" },
      { label: "LCM Pressure Gauge - 21 KG", qty: "2" },
      { label: "LCM Pressure Gauge - 7 KG", qty: "1" },
      { label: "Sand Media", qty: "240 KG" },
      { label: "Carbon Media", qty: "75 KG" },
      { label: "UPVC Pipe Fitting", qty: "1 Set" },
      { label: "After High Pressure Pump SS Pipe Line", qty: "120 KG" },
    ],
  },
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function ProductPage() {
  return (
    <main className="page-shell">
      {/* ── HERO ── */}
      <section className="page-hero page-hero-product">
        <div className="container">
          <div className="section-tag">Dr. Aquagrand — Drink Pure, Be Sure</div>
          <h1 className="section-title" style={{ color: "#fff" }}>
            Dr. Aquagrand{" "}
            <span style={{ color: "var(--accent-2)" }}>Water Purifiers &amp; RO Plants</span>
          </h1>
          <p className="section-sub">
            Complete Dr. Aquagrand product range — from domestic RO+UV+TA water purifiers
            to commercial and industrial RO plants (25 LPH to 2000 LPH) with installation
            and after-sales support.
          </p>
          <div className="hero-actions">
            <a
              href={waLink(
                "Hi! I want to enquire about Dr. Aquagrand RO purifiers and plants.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <i className="fab fa-whatsapp" /> WhatsApp Enquiry
            </a>
            <Link href="/contact" className="btn-ghost">
              Book Free Water Test
            </Link>
          </div>
        </div>
      </section>

      {/* ── QUICK SECTION NAV ── */}
      <div
        style={{
          background: "var(--water-1)",
          borderBottom: "1px solid var(--water-2)",
          padding: "14px 0",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#aquagrand-home"
            style={{
              padding: "8px 18px",
              borderRadius: "30px",
              background: "var(--primary)",
              color: "#fff",
              fontSize: "0.82rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Domestic RO Purifiers (6 Models)
          </a>
          <a
            href="#commercial-ro"
            style={{
              padding: "8px 18px",
              borderRadius: "30px",
              background: "#fff",
              color: "var(--primary)",
              border: "1px solid var(--water-2)",
              fontSize: "0.82rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Commercial R.O. Plants (25–110 LPH)
          </a>
          <a
            href="#industrial-ro"
            style={{
              padding: "8px 18px",
              borderRadius: "30px",
              background: "#fff",
              color: "var(--primary)",
              border: "1px solid var(--water-2)",
              fontSize: "0.82rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Industrial RO Plants (250–2000 LPH)
          </a>
        </div>
      </div>

      {/* ── 1. DR. AQUAGRAND HOME RO PURIFIERS ── */}
      <section id="aquagrand-home" className="container page-content">
        <div className="section-header center" style={{ marginBottom: "48px" }}>
          <div className="section-tag">Dr. Aquagrand Domestic Range</div>
          <h2 className="section-title">
            Home RO <span style={{ color: "var(--accent)" }}>Purifiers</span>
          </h2>
          <p className="section-sub">
            RO + UV + TA purifiers featuring Mineral Charge, Patented Active Copper,
            and Patented Alkaline technologies. Works even at Zero Water Pressure for
            multiple sources of water up to 2,000 ppm TDS.
          </p>
        </div>

        <div className="products-grid">
          {AQUAGRAND_HOME_PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="product-card"
              style={{
                borderTop: `4px solid ${p.accent}`,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                className="product-badge-tag"
                style={{
                  background: `linear-gradient(135deg,${p.color},${p.accent})`,
                  color: "#fff",
                }}
              >
                {p.badge}
              </div>

              <div
                className="product-img-wrap"
                style={{
                  background: `linear-gradient(180deg,${p.color}14 0%,${p.accent}08 100%)`,
                  minHeight: "210px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "16px",
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    maxWidth: "180px",
                    maxHeight: "180px",
                    objectFit: "contain",
                  }}
                />
              </div>

              <div
                className="product-body"
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div className="product-model">{p.purification}</div>
                  <h3 className="product-name">{p.name}</h3>

                  <ul className="product-features">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginBottom: "16px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.74rem",
                        background: "var(--water-1)",
                        color: "var(--primary)",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontWeight: 600,
                      }}
                    >
                      Storage: {p.storage}
                    </span>
                    <span
                      style={{
                        fontSize: "0.74rem",
                        background: "var(--water-1)",
                        color: "var(--primary)",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontWeight: 600,
                      }}
                    >
                      TDS {p.tds}
                    </span>
                  </div>
                </div>

                <div className="product-footer">
                  <div className="product-price">
                    <small>MRP</small>
                    <span style={{ color: p.color, fontWeight: 700 }}>
                      {p.price}
                    </span>
                  </div>
                  <a
                    href={waLink(
                      `Hi! I'm interested in ${p.name} (MRP ${p.price}). Please share details.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-product"
                    style={{
                      background: `linear-gradient(135deg,${p.color},${p.accent})`,
                    }}
                  >
                    <i className="fab fa-whatsapp" /> Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="page-quote" style={{ marginTop: "48px" }}>
          <h3>Standard Across All Dr. Aquagrand Domestic Models</h3>
          <p
            style={{
              color: "rgba(255,255,255,0.88)",
              marginTop: "12px",
              lineHeight: 1.7,
            }}
          >
            ✅ <strong>RO + UV + TA</strong> Purification | ✅{" "}
            <strong>UV Led</strong> &amp; <strong>Taste Adjuster</strong> | ✅ Works
            even at <strong>Zero Water Pressure</strong> | ✅{" "}
            <strong>10 Liters</strong> Storage Capacity | ✅ For{" "}
            <strong>Multiple Sources of Water</strong> (TDS up to 2,000 ppm)
          </p>
          <div style={{ marginTop: "24px" }}>
            <a
              href={waLink(
                "Hi! I want to know more about Dr. Aquagrand RO purifiers. Please help me choose the right model.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              Ask Our Expert
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. COMMERCIAL R.O. PLANTS ── */}
      <section
        id="commercial-ro"
        className="container page-content"
        style={{ paddingTop: "80px" }}
      >
        <div className="section-header center" style={{ marginBottom: "48px" }}>
          <div className="section-tag">Commercial Series</div>
          <h2 className="section-title">
            Dr. Aquagrand{" "}
            <span style={{ color: "var(--accent)" }}>Commercial R.O. Plants</span>
          </h2>
          <p className="section-sub">
            5-Stage Filtration Premium White commercial RO systems with optional UV
            Plant configurations — ideal for offices, clinics, restaurants, hotels,
            and schools.
          </p>
        </div>

        <div className="commercial-grid">
          {COMMERCIAL_PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="commercial-card"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid var(--water-2)",
              }}
            >
              <div>
                <div
                  style={{
                    marginBottom: "16px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "var(--water-1)",
                    padding: "16px",
                    textAlign: "center",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      background: "var(--primary)",
                      color: "#fff",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "20px",
                    }}
                  >
                    {p.roFinish}
                  </span>
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{
                      maxWidth: "100%",
                      maxHeight: "170px",
                      objectFit: "contain",
                      margin: "0 auto",
                    }}
                  />
                </div>

                <h3>{p.name}</h3>
                <p
                  style={{
                    color: "var(--text-light)",
                    fontSize: "0.82rem",
                    marginBottom: "12px",
                  }}
                >
                  {p.forUse}
                </p>

                <ul className="comm-specs">
                  <li>
                    <span>Filtration</span>
                    <span style={{ fontWeight: 600 }}>{p.filtration}</span>
                  </li>
                  <li>
                    <span>RO Capacity</span>
                    <span style={{ fontWeight: 600 }}>{p.roCapacity}</span>
                  </li>
                  <li>
                    <span>RO Plant M.R.P.</span>
                    <span style={{ color: "var(--primary)", fontWeight: 700 }}>
                      {p.roPrice}
                    </span>
                  </li>
                  <li>
                    <span>UV Plant Capacity</span>
                    <span style={{ fontWeight: 600 }}>{p.uvCapacity}</span>
                  </li>
                  <li>
                    <span>UV Plant M.R.P.</span>
                    <span style={{ color: "var(--accent)", fontWeight: 700 }}>
                      {p.uvPrice}
                    </span>
                  </li>
                </ul>

                <ul
                  className="product-features"
                  style={{ textAlign: "left", margin: "14px 0" }}
                >
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p
                  style={{
                    fontSize: "0.74rem",
                    color: "var(--text-light)",
                    marginBottom: "14px",
                    fontWeight: 600,
                  }}
                >
                  * {p.priceNote}
                </p>

                <a
                  href={waLink(
                    `Hi! I'm interested in the Dr. Aquagrand ${p.name} (RO MRP ${p.roPrice}). Please share details.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-product"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <i className="fab fa-whatsapp" /> Get Quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 3. INDUSTRIAL RO PLANTS ── */}
      <section
        id="industrial-ro"
        className="container page-content"
        style={{ paddingTop: "80px" }}
      >
        <div className="section-header center" style={{ marginBottom: "48px" }}>
          <div className="section-tag">Industrial Series</div>
          <h2 className="section-title">
            Dr. Aquagrand{" "}
            <span style={{ color: "var(--accent)" }}>Industrial RO Plants</span>
          </h2>
          <p className="section-sub">
            Heavy-duty SS Skid 202 industrial RO plants from 250 LPH to 2000 LPH
            built with LUBI high-pressure pumps, CRI raw water pumps, LCM panels,
            and FRP pressure vessels.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "24px",
          }}
        >
          {INDUSTRIAL_PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="commercial-card"
              style={{
                background: "linear-gradient(180deg,var(--water-1) 0%,#fff 35%)",
                border: "2px solid var(--water-2)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    marginBottom: "14px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "#fff",
                    padding: "12px",
                    border: "1px solid var(--water-2)",
                    textAlign: "center",
                  }}
                >
                  <img
                    src={p.image}
                    alt={`Dr. Aquagrand ${p.name}`}
                    style={{
                      maxWidth: "100%",
                      maxHeight: "160px",
                      objectFit: "contain",
                      margin: "0 auto",
                    }}
                  />
                </div>

                <div style={{ textAlign: "center", marginBottom: "14px" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-playfair)",
                      color: "var(--primary-dark)",
                      fontSize: "1.25rem",
                      marginBottom: "4px",
                    }}
                  >
                    {p.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-light)",
                    }}
                  >
                    {p.forUse}
                  </p>
                </div>

                <div
                  style={{
                    background: "#fff",
                    border: "1px solid var(--water-2)",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      color: "var(--primary)",
                      marginBottom: "8px",
                      paddingBottom: "6px",
                      borderBottom: "1px solid var(--water-1)",
                    }}
                  >
                    Technical Specifications
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      fontSize: "0.78rem",
                    }}
                  >
                    {p.specs.map((spec) => (
                      <li
                        key={spec.label}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: "8px",
                          padding: "5px 0",
                          borderBottom: "1px dashed #e6eef5",
                        }}
                      >
                        <span style={{ color: "var(--text-mid)", textAlign: "left" }}>
                          {spec.label}
                        </span>
                        <span
                          style={{
                            fontWeight: 700,
                            color: "var(--primary-dark)",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {spec.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "1.6rem",
                    fontWeight: 700,
                    color: "var(--primary)",
                    lineHeight: 1.1,
                  }}
                >
                  {p.price}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--text-light)",
                    marginBottom: "14px",
                  }}
                >
                  {p.note}
                </div>
                <a
                  href={waLink(
                    `Hi! I need a quote for Dr. Aquagrand ${p.name} (${p.price} ${p.note}). Please share details and installation info.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-product"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    fontSize: "0.82rem",
                  }}
                >
                  <i className="fab fa-whatsapp" /> Get Quote
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="page-quote" style={{ marginTop: "48px" }}>
          <h3>Need a Custom Industrial RO Capacity?</h3>
          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              marginTop: "12px",
              lineHeight: 1.7,
            }}
          >
            We supply and install Dr. Aquagrand industrial RO plants tailored to
            your raw water TDS and daily output requirement, complete with pre-treatment
            sand &amp; carbon media and UPVC/SS piping.
          </p>
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            <a
              href={waLink(
                "Hi! I need a custom Dr. Aquagrand commercial/industrial RO plant. Please help me with a site survey and quotation.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              <i className="fab fa-whatsapp" /> Request Site Survey
            </a>
            <Link href="/contact" className="btn-ghost">
              Call Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section className="cta-strip">
        <div className="container">
          <div>
            <h2>Not sure which RO is right for you?</h2>
            <p>
              We test your water and recommend the perfect Dr. Aquagrand system —
              free of charge.
            </p>
          </div>
          <div className="cta-btns">
            <a
              href={waLink(
                "Hi! I need help choosing the right Dr. Aquagrand RO purifier. Can you help me with a free water test?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              <i className="fab fa-whatsapp" /> WhatsApp Us
            </a>
            <Link href="/contact" className="btn-ghost">
              Book Free Test
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
