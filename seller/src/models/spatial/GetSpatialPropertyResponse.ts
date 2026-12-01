import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPropertyResponseData,
  GetSpatialPropertyResponseDataFromJSON,
  GetSpatialPropertyResponseDataFromJSONTyped,
  GetSpatialPropertyResponseDataToJSON,
} from './GetSpatialPropertyResponseData.ts';

export interface GetSpatialPropertyResponse {
  data: GetSpatialPropertyResponseData;
}

export function GetSpatialPropertyResponseFromJSON(json: any): GetSpatialPropertyResponse {
  return GetSpatialPropertyResponseFromJSONTyped(json, false);
}

export function GetSpatialPropertyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialPropertyResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialPropertyResponseToJSON(value?: GetSpatialPropertyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialPropertyResponseDataToJSON(value.data),
  };
}

