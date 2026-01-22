import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "2.5rem 1.5rem",
      }}
    >
      <h1 style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>
        Page introuvable
      </h1>
      <p style={{ marginBottom: "1.5rem" }}>La page demandée n’existe pas</p>
      <Link href="/">Retour à l’accueil</Link>
    </main>
  );
}
