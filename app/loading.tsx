import { CircularProgress } from "@mui/material";

export default function Loading() {
  return (
    <main
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "2.5rem 1.5rem",
      }}
    >
      <CircularProgress size={28} sx={{ mb: 1.5 }} />
      <p>Loading…</p>
    </main>
  );
}
