"use client";

import { Provider as ReduxProvider } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";

import { store } from "@/store/store";
import { theme } from "@/theme";

export function ProviderLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <ReduxProvider store={store}>{children}</ReduxProvider>
    </ThemeProvider>
  );
}
