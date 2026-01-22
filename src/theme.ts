"use client";

import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Theme {
    customSizes: {
      paymentCardMaxWidth: number;
    };
  }

  interface ThemeOptions {
    customSizes?: {
      paymentCardMaxWidth?: number;
    };
  }
}

export const theme = createTheme({
  customSizes: {
    paymentCardMaxWidth: 420,
  },
});
