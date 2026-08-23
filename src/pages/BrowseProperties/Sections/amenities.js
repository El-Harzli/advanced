import {
  IoCarSportOutline,
  IoWaterOutline,
  IoSnowOutline,
  IoCheckmarkOutline,
  IoHeartOutline,
  IoLeafOutline,
} from "react-icons/io5";

export const ALL_CONVENIENCES = [
  { id: "garage", label: "Garage", icon: IoCarSportOutline },
  { id: "pool", label: "Swimming pool", icon: IoWaterOutline },
  { id: "ac", label: "Air conditioning", icon: IoSnowOutline },
  { id: "furnished", label: "Furnished", icon: IoCheckmarkOutline },
  { id: "pets", label: "Pets allowed", icon: IoHeartOutline },
  { id: "land", label: "Land / garden", icon: IoLeafOutline },
];

export function amenityLabel(id) {
  return ALL_CONVENIENCES.find((c) => c.id === id)?.label ?? id;
}

export function amenityIcon(id) {
  return ALL_CONVENIENCES.find((c) => c.id === id)?.icon ?? null;
}