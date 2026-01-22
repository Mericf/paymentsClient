"use client";

import { Drawer as MuiDrawer } from "@mui/material";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Drawer({ open, onClose, children }: DrawerProps) {
  return (
    <MuiDrawer
      anchor="right"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{ sx: { width: { xs: "100%", sm: 420 } } }}
    >
      {children}
    </MuiDrawer>
  );
}
