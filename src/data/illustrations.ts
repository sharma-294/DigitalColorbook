import { IllustrationPlate } from '../types/coloring';
import { KIDS_PLATES } from './plates/kidsPlates';
import { RADIAL_PLATES } from './plates/radialPlates';

export const ILLUSTRATION_PLATES: IllustrationPlate[] = [
  ...KIDS_PLATES,
  ...RADIAL_PLATES,
].sort((a, b) => a.plateNumber.localeCompare(b.plateNumber));

export function getFillableRegionCount(plate: IllustrationPlate): number {
  return plate.regions.filter((r) => !r.inkOnly).length;
}
