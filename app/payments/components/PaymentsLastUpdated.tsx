"use client";

import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

type PaymentsLastUpdatedProps = {
  lastUpdatedLabel: string;
  onRefresh: () => void;
};

export function PaymentsLastUpdated({
  lastUpdatedLabel,
  onRefresh,
}: PaymentsLastUpdatedProps) {
  return (
    <Stack
      direction="row"
      spacing={2}
      justifyContent="center"
      alignItems="center"
      mt={4}
    >
      <Typography variant="body2" color="text.secondary">
        Dernière mise à jour à {lastUpdatedLabel}
      </Typography>
      <Tooltip title="Forcer le rechargement">
        <IconButton size="small" onClick={onRefresh} aria-label="Recharger">
          <RefreshIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
