"use client";

import { Box, Container } from "@mui/material";
import { AppErrorCard } from "../../components/AppErrorCard";
import { PAYMENTS_MIN_HEIGHT, PAYMENTS_SURFACE_BG } from "../styles";

type PaymentsErrorProps = {
  message?: string | null;
};

export function PaymentsError({ message }: PaymentsErrorProps) {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <Box bgcolor={PAYMENTS_SURFACE_BG} minHeight={PAYMENTS_MIN_HEIGHT} py={10}>
      <Container maxWidth="sm">
        <AppErrorCard
          title="Oups, une erreur est survenue."
          message={
            message ?? "Impossible de charger les donnees pour le moment."
          }
          actionLabel="Recharger l'application"
          onAction={handleReload}
        />
      </Container>
    </Box>
  );
}
