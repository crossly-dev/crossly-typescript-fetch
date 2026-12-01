import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGamePackageVersionResponseData,
  GetWorldGamePackageVersionResponseDataFromJSON,
  GetWorldGamePackageVersionResponseDataFromJSONTyped,
  GetWorldGamePackageVersionResponseDataToJSON,
} from './GetWorldGamePackageVersionResponseData.ts';

export interface GetWorldGamePackageVersionResponse {
  data: GetWorldGamePackageVersionResponseData;
}

export function GetWorldGamePackageVersionResponseFromJSON(json: any): GetWorldGamePackageVersionResponse {
  return GetWorldGamePackageVersionResponseFromJSONTyped(json, false);
}

export function GetWorldGamePackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGamePackageVersionResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGamePackageVersionResponseToJSON(value?: GetWorldGamePackageVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGamePackageVersionResponseDataToJSON(value.data),
  };
}

