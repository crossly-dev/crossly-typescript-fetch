import { exists, mapValues } from '../../runtime.ts';
import {
  ListSpatialStreetMineItem,
  ListSpatialStreetMineItemFromJSON,
  ListSpatialStreetMineItemFromJSONTyped,
  ListSpatialStreetMineItemToJSON,
} from '../spatial/ListSpatialStreetMineItem.ts';

export interface SpatialStreetResponse {
  data: ListSpatialStreetMineItem;
}

export function SpatialStreetResponseFromJSON(json: any): SpatialStreetResponse {
  return SpatialStreetResponseFromJSONTyped(json, false);
}

export function SpatialStreetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialStreetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListSpatialStreetMineItemFromJSON(json['data']),
  };
}

export function SpatialStreetResponseToJSON(value?: SpatialStreetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListSpatialStreetMineItemToJSON(value.data),
  };
}

