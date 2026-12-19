/** Turns a stored option value (e.g. "in-person") back into its readable label for emails. */
export function labelOf(options: ReadonlyArray<{ value: string; label: string }>, value: string | undefined) {
  if (!value) return undefined;
  return options.find((o) => o.value === value)?.label ?? value;
}
