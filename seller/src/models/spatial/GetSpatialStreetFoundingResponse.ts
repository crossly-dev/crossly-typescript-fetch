import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetFoundingResponseData,
  GetSpatialStreetFoundingResponseDataFromJSON,
  GetSpatialStreetFoundingResponseDataFromJSONTyped,
  GetSpatialStreetFoundingResponseDataToJSON,
} from './GetSpatialStreetFoundingResponseData.ts';

export interface GetSpatialStreetFoundingResponse {
  data: GetSpatialStreetFoundingResponseData;
}

export function GetSpatialStreetFoundingResponseFromJSON(json: any): GetSpatialStreetFoundingResponse {
  return GetSpatialStreetFoundingResponseFromJSONTyped(json, false);
}

export function GetSpatialStreetFoundingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetFoundingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialStreetFoundingResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialStreetFoundingResponseToJSON(value?: GetSpatialStreetFoundingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialStreetFoundingResponseDataToJSON(value.data),
  };
}

