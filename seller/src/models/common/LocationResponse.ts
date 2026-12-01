import { exists, mapValues } from '../../runtime.ts';
import {
  ListLocationsItem,
  ListLocationsItemFromJSON,
  ListLocationsItemFromJSONTyped,
  ListLocationsItemToJSON,
} from '../location/ListLocationsItem.ts';

export interface LocationResponse {
  data: ListLocationsItem;
}

export function LocationResponseFromJSON(json: any): LocationResponse {
  return LocationResponseFromJSONTyped(json, false);
}

export function LocationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LocationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLocationsItemFromJSON(json['data']),
  };
}

export function LocationResponseToJSON(value?: LocationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLocationsItemToJSON(value.data),
  };
}

