type Params = {
  force: boolean;
  hasData: boolean;
  fetchedAt: number | null | undefined;
  durationValidity: number;
};

export const shouldFetch = ({
  force,
  hasData,
  fetchedAt,
  durationValidity,
}: Params): boolean => {
  if (force) return true;
  if (!hasData || fetchedAt == null) return true;
  return Date.now() - fetchedAt >= durationValidity;
};
