import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorStreetsItem,
  ListWorldDecorStreetsItemFromJSON,
  ListWorldDecorStreetsItemFromJSONTyped,
  ListWorldDecorStreetsItemToJSON,
} from '../world/ListWorldDecorStreetsItem.ts';

export interface GetSpatialStreetDecorResponse {
  data: ListWorldDecorStreetsItem;
}

export function GetSpatialStreetDecorResponseFromJSON(json: any): GetSpatialStreetDecorResponse {
  return GetSpatialStreetDecorResponseFromJSONTyped(json, false);
}

export function GetSpatialStreetDecorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetDecorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldDecorStreetsItemFromJSON(json['data']),
  };
}

export function GetSpatialStreetDecorResponseToJSON(value?: GetSpatialStreetDecorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldDecorStreetsItemToJSON(value.data),
  };
}

