"use client";

import { Control, FieldValues } from "react-hook-form";

export function asControlFieldValues<T extends FieldValues>(
  control: Control<T>,
): Control<FieldValues> {
  return control as unknown as Control<FieldValues>;
}
