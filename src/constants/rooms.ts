/**
 * Room Configuration Constants
 */

import { RoomName } from '@/types';

export const ROOMS: readonly RoomName[] = [
  "Living Room",
  "Bedroom 1",
  "Bedroom 2",
  "Kitchen",
  "Washroom 1",
  "Washroom 2",
  "Balcony 1",
  "Balcony 2",
  "Dining Area"
] as const;

export const ROOM_SCENE_MODES: Record<string, string[]> = {
  "Living Room": ["Movie Mode", "Guest Mode", "Relax Mode"],
  "Bedroom 1": ["Sleep Mode", "Wake-up Mode"],
  "Bedroom 2": ["Sleep Mode", "Wake-up Mode"],
  "Balcony 1": ["Auto Sunset ON"],
  "Balcony 2": ["Auto Sunset ON"],
};
