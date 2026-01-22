"use client";

import { Button, Card, CardContent, Stack, Typography } from "@mui/material";

type AppErrorCardProps = {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function AppErrorCard({
  title = "Une erreur est survenue.",
  message,
  actionLabel,
  onAction,
}: AppErrorCardProps) {
  return (
    <Card elevation={3} sx={{ width: "fit-content", mx: "auto" }}>
      <CardContent sx={{ px: 4, py: 3 }}>
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
          {message ? (
            <Typography color="text.secondary">{message}</Typography>
          ) : null}
          {actionLabel && onAction ? (
            <Button variant="contained" onClick={onAction}>
              {actionLabel}
            </Button>
          ) : null}
        </Stack>
      </CardContent>
    </Card>
  );
}
