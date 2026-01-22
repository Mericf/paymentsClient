"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorProps) {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "2.5rem 1.5rem",
      }}
    >
      <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
        Une erreur est survenue
      </h1>
      <p style={{ marginBottom: "1.5rem" }}>
        Nous n’avons pas pu afficher cette page. Veuillez réessayer.
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          background: "#111827",
          color: "#ffffff",
          border: "none",
          padding: "0.6rem 1rem",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        Réessayer
      </button>
    </main>
  );
}
