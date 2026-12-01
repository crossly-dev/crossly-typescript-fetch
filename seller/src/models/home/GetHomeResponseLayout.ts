import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseLayoutItem,
  GetHomeResponseLayoutItemFromJSON,
  GetHomeResponseLayoutItemFromJSONTyped,
  GetHomeResponseLayoutItemToJSON,
} from './GetHomeResponseLayoutItem.ts';
import {
  GetHomeResponseLayoutRef,
  GetHomeResponseLayoutRefFromJSON,
  GetHomeResponseLayoutRefFromJSONTyped,
  GetHomeResponseLayoutRefToJSON,
} from './GetHomeResponseLayoutRef.ts';

export interface GetHomeResponseLayout {
  kind: GetHomeResponseLayoutKindEnum;
  model: string;
  ref?: GetHomeResponseLayoutRef | null;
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
  tint?: GetHomeResponseLayoutTintEnum;
  item?: GetHomeResponseLayoutItem | null;
}

export enum GetHomeResponseLayoutKindEnum {
  Display = 'display',
  Prop = 'prop'
}/**
*/
export enum GetHomeResponseLayoutTintEnum {
  Oat = 'oat',
  Sage = 'sage',
  Forest = 'forest',
  Navy = 'navy',
  Clay = 'clay',
  Mustard = 'mustard',
  Blush = 'blush',
  Charcoal = 'charcoal'
}

export function GetHomeResponseLayoutFromJSON(json: any): GetHomeResponseLayout {
  return GetHomeResponseLayoutFromJSONTyped(json, false);
}

export function GetHomeResponseLayoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseLayout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'model': json['model'],
    'ref': !exists(json, 'ref') ? undefined : GetHomeResponseLayoutRefFromJSON(json['ref']),
    'position': json['position'],
    'rotationY': json['rotationY'],
    'slot': !exists(json, 'slot') ? undefined : json['slot'],
    'set': !exists(json, 'set') ? undefined : json['set'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'item': !exists(json, 'item') ? undefined : GetHomeResponseLayoutItemFromJSON(json['item']),
  };
}

export function GetHomeResponseLayoutToJSON(value?: GetHomeResponseLayout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'model': value.model,
    'ref': GetHomeResponseLayoutRefToJSON(value.ref),
    'position': value.position,
    'rotationY': value.rotationY,
    'slot': value.slot,
    'set': value.set,
    'tint': value.tint,
    'item': GetHomeResponseLayoutItemToJSON(value.item),
  };
}

