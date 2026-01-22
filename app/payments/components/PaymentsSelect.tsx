"use client";

import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

export type SelectOption<TValue> = { value: TValue; label: string };

type PaymentsSelectProps<TValue extends string> = {
  id: string;
  label: string;
  value: TValue;
  options: Array<SelectOption<TValue>>;
  width: number;
  onChange: (value: TValue) => void;
};

const controlSx = {
  "& .MuiInputBase-root": { height: 32 },
  "& .MuiInputLabel-root": { fontSize: "0.8rem" },
  "& .MuiSelect-select": { fontSize: "0.8rem" },
} as const;

export function PaymentsSelect<TValue extends string>({
  id,
  label,
  value,
  options,
  width,
  onChange,
}: PaymentsSelectProps<TValue>) {
  return (
    <FormControl
      size="small"
      sx={{
        width: { xs: "100%", sm: width },
        ...controlSx,
      }}
    >
      <InputLabel id={`${id}-label`}>{label}</InputLabel>
      <Select
        labelId={`${id}-label`}
        value={value}
        label={label}
        onChange={(event) => onChange(event.target.value as TValue)}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
