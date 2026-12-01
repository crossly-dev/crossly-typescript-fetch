import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmployeeConfigResponseData,
  GetSpatialEmployeeConfigResponseDataFromJSON,
  GetSpatialEmployeeConfigResponseDataFromJSONTyped,
  GetSpatialEmployeeConfigResponseDataToJSON,
} from './GetSpatialEmployeeConfigResponseData.ts';

export interface GetSpatialEmployeeConfigResponse {
  data: GetSpatialEmployeeConfigResponseData;
}

export function GetSpatialEmployeeConfigResponseFromJSON(json: any): GetSpatialEmployeeConfigResponse {
  return GetSpatialEmployeeConfigResponseFromJSONTyped(json, false);
}

export function GetSpatialEmployeeConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmployeeConfigResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSpatialEmployeeConfigResponseDataFromJSON(json['data']),
  };
}

export function GetSpatialEmployeeConfigResponseToJSON(value?: GetSpatialEmployeeConfigResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSpatialEmployeeConfigResponseDataToJSON(value.data),
  };
}

