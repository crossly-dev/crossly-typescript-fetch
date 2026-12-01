import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseData,
  GetSpatialPublicResponseDataFromJSON,
  GetSpatialPublicResponseDataFromJSONTyped,
  GetSpatialPublicResponseDataToJSON,
} from './GetSpatialPublicResponseData.ts';

export interface GetSpatialPublicResponse {
  data: GetSpatialPublicResponseData;
}

export function GetSpatialPublicResponseFromJSON(json: any): GetSpatialPublicResponse {
  return GetSpatialPublicResponseFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialPublicResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialPublicResponseToJSON(value?: GetSpatialPublicResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialPublicResponseDataToJSON(value.data),
  };
}

