"use client";

import { IconButton, Tooltip } from "@mui/material";
import ReplayIcon from "@mui/icons-material/Replay";

type ResetSortButtonProps = {
  onReset: () => void;
};

export function PaymentsResetSortButton({ onReset }: ResetSortButtonProps) {
  return (
    <Tooltip title="Réinitialiser">
      <IconButton size="small" onClick={onReset} aria-label="Réinitialiser">
        <ReplayIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}
