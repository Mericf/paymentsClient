import type { RootState } from "@/store/store";

export const selectAppLoading = (state: RootState) => state.app.isLoading;
