import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGamePackageResponseData,
  GetWorldGamePackageResponseDataFromJSON,
  GetWorldGamePackageResponseDataFromJSONTyped,
  GetWorldGamePackageResponseDataToJSON,
} from './GetWorldGamePackageResponseData.ts';

export interface GetWorldGamePackageResponse {
  data: GetWorldGamePackageResponseData;
}

export function GetWorldGamePackageResponseFromJSON(json: any): GetWorldGamePackageResponse {
  return GetWorldGamePackageResponseFromJSONTyped(json, false);
}

export function GetWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGamePackageResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGamePackageResponseToJSON(value?: GetWorldGamePackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGamePackageResponseDataToJSON(value.data),
  };
}

