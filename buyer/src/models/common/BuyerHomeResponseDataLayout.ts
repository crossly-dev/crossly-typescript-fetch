import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseDataLayoutItem,
  BuyerHomeResponseDataLayoutItemFromJSON,
  BuyerHomeResponseDataLayoutItemFromJSONTyped,
  BuyerHomeResponseDataLayoutItemToJSON,
} from './BuyerHomeResponseDataLayoutItem.ts';
import {
  BuyerHomeResponseDataLayoutRef,
  BuyerHomeResponseDataLayoutRefFromJSON,
  BuyerHomeResponseDataLayoutRefFromJSONTyped,
  BuyerHomeResponseDataLayoutRefToJSON,
} from './BuyerHomeResponseDataLayoutRef.ts';

export interface BuyerHomeResponseDataLayout {
  kind: BuyerHomeResponseDataLayoutKindEnum;
  model: string;
  ref?: BuyerHomeResponseDataLayoutRef | null;
  position: Array<number>;
  /**
   * Radians, a multiple of PI/2.
   */
  rotationY: number;
  /**
   * Shelf displays: which slot on the shelf.
   */
  slot?: number | null;
  /**
   * A set wall: which set it shows, "category/brand/model" (HOME_SET_KEY). Absent: the owner's most complete.
   */
  set?: string | null;
  /**
   * A furniture piece's colour (HOME_TINTS key): its fabric and finish take it. Absent: as made.
   */
  tint?: BuyerHomeResponseDataLayoutTintEnum;
  item?: BuyerHomeResponseDataLayoutItem | null;
}

export enum BuyerHomeResponseDataLayoutKindEnum {
  Display = 'display',
  Prop = 'prop'
}/**
*/
export enum BuyerHomeResponseDataLayoutTintEnum {
  Oat = 'oat',
  Sage = 'sage',
  Forest = 'forest',
  Navy = 'navy',
  Clay = 'clay',
  Mustard = 'mustard',
  Blush = 'blush',
  Charcoal = 'charcoal'
}

export function BuyerHomeResponseDataLayoutFromJSON(json: any): BuyerHomeResponseDataLayout {
  return BuyerHomeResponseDataLayoutFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataLayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataLayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'model': json['model'],
    'ref': !exists(json, 'ref') ? undefined : BuyerHomeResponseDataLayoutRefFromJSON(json['ref']),
    'position': json['position'],
    'rotationY': json['rotationY'],
    'slot': !exists(json, 'slot') ? undefined : json['slot'],
    'set': !exists(json, 'set') ? undefined : json['set'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'item': !exists(json, 'item') ? undefined : BuyerHomeResponseDataLayoutItemFromJSON(json['item']),
  };
}

export function BuyerHomeResponseDataLayoutToJSON(value?: BuyerHomeResponseDataLayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'model': value.model,
    'ref': BuyerHomeResponseDataLayoutRefToJSON(value.ref),
    'position': value.position,
    'rotationY': value.rotationY,
    'slot': value.slot,
    'set': value.set,
    'tint': value.tint,
    'item': BuyerHomeResponseDataLayoutItemToJSON(value.item),
  };
}

