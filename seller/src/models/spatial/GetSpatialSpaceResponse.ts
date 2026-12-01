import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSpaceResponseData,
  GetSpatialSpaceResponseDataFromJSON,
  GetSpatialSpaceResponseDataFromJSONTyped,
  GetSpatialSpaceResponseDataToJSON,
} from './GetSpatialSpaceResponseData.ts';

export interface GetSpatialSpaceResponse {
  data: GetSpatialSpaceResponseData;
}

export function GetSpatialSpaceResponseFromJSON(json: any): GetSpatialSpaceResponse {
  return GetSpatialSpaceResponseFromJSONTyped(json, false);
}

export function GetSpatialSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialSpaceResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialSpaceResponseToJSON(value?: GetSpatialSpaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialSpaceResponseDataToJSON(value.data),
  };
}

