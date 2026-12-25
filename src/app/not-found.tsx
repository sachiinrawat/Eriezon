import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "75vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "140px 24px 80px",
        textAlign: "center",
        background: "#eff2f5",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-handlee), cursive",
          fontSize: "1.4rem",
          color: "#49a760",
          marginBottom: "8px",
        }}
      >
        Page Not Found
      </span>
      <h1
        style={{
          fontFamily: "var(--font-manrope), sans-serif",
          fontSize: "clamp(4rem, 10vw, 6.5rem)",
          fontWeight: 800,
          color: "#1f4e3d",
          lineHeight: 1,
          marginBottom: "16px",
        }}
      >
        404
      </h1>
      <p
        style={{
          color: "#787878",
          maxWidth: "460px",
          marginBottom: "28px",
          lineHeight: 1.7,
        }}
      >
        The page you are looking for does not exist or may have been moved.
      </p>
      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/"
          style={{
            background: "#49a760",
            color: "#ffffff",
            padding: "12px 26px",
            borderRadius: "6px",
            fontWeight: 700,
          }}
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          style={{
            background: "#f7c35f",
            color: "#04000b",
            padding: "12px 26px",
            borderRadius: "6px",
            fontWeight: 700,
          }}
        >
          Explore Products
        </Link>
      </div>
    </main>
  );
}
