import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetResponseData,
  GetSpatialStreetResponseDataFromJSON,
  GetSpatialStreetResponseDataFromJSONTyped,
  GetSpatialStreetResponseDataToJSON,
} from './GetSpatialStreetResponseData.ts';

export interface GetSpatialStreetResponse {
  data: GetSpatialStreetResponseData;
}

export function GetSpatialStreetResponseFromJSON(json: any): GetSpatialStreetResponse {
  return GetSpatialStreetResponseFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialStreetResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialStreetResponseToJSON(value?: GetSpatialStreetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialStreetResponseDataToJSON(value.data),
  };
}

