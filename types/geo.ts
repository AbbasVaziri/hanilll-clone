export type LatLngTuple = [number, number];

export type LatLngLike = LatLngTuple | { lat: number; lng: number };

export function toLatLngTuple(
  value: LatLngLike | null | undefined,
): LatLngTuple | null {
  if (!value) return null;
  if (Array.isArray(value)) return value;
  return [value.lat, value.lng];
}
