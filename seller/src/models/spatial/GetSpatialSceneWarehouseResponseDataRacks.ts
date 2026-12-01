import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataProfileItemSize,
  GetSpatialPublicResponseDataProfileItemSizeFromJSON,
  GetSpatialPublicResponseDataProfileItemSizeFromJSONTyped,
  GetSpatialPublicResponseDataProfileItemSizeToJSON,
} from './GetSpatialPublicResponseDataProfileItemSize.ts';

export interface GetSpatialSceneWarehouseResponseDataRacks {
  /**
   * The `spatial_nodes` id. Moves, placements and replays key on it.
   */
  id: string;
  code: string;
  label: string;
  unitKey: string;
  model: string;
  size: GetSpatialPublicResponseDataProfileItemSize;
  /**
   * Floor contact point, metres; y = 0 is the floor.
   */
  position: Array<number>;
  levels: number;
  capacity: number;
  stocked: number;
  /**
   * stocked / capacity, clamped to [0, 1]; 0 for scenery.
   */
  fill: number;
  scenery: boolean;
  /**
   * False when the seller never positioned it and it was laid out for them.
   */
  positioned: boolean;
  items: Array<{ [key: string]: any; }>;
}

export function GetSpatialSceneWarehouseResponseDataRacksFromJSON(json: any): GetSpatialSceneWarehouseResponseDataRacks {
  return GetSpatialSceneWarehouseResponseDataRacksFromJSONTyped(json, false);
}

export function GetSpatialSceneWarehouseResponseDataRacksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWarehouseResponseDataRacks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'label': json['label'],
    'unitKey': json['unitKey'],
    'model': json['model'],
    'size': GetSpatialPublicResponseDataProfileItemSizeFromJSON(json['size']),
    'position': json['position'],
    'levels': json['levels'],
    'capacity': json['capacity'],
    'stocked': json['stocked'],
    'fill': json['fill'],
    'scenery': json['scenery'],
    'positioned': json['positioned'],
    'items': json['items'],
  };
}

export function GetSpatialSceneWarehouseResponseDataRacksToJSON(value?: GetSpatialSceneWarehouseResponseDataRacks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'label': value.label,
    'unitKey': value.unitKey,
    'model': value.model,
    'size': GetSpatialPublicResponseDataProfileItemSizeToJSON(value.size),
    'position': value.position,
    'levels': value.levels,
    'capacity': value.capacity,
    'stocked': value.stocked,
    'fill': value.fill,
    'scenery': value.scenery,
    'positioned': value.positioned,
    'items': value.items,
  };
}

