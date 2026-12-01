import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGamePackageStatResponseData,
  GetWorldGamePackageStatResponseDataFromJSON,
  GetWorldGamePackageStatResponseDataFromJSONTyped,
  GetWorldGamePackageStatResponseDataToJSON,
} from './GetWorldGamePackageStatResponseData.ts';

export interface GetWorldGamePackageStatResponse {
  data: GetWorldGamePackageStatResponseData;
}

export function GetWorldGamePackageStatResponseFromJSON(json: any): GetWorldGamePackageStatResponse {
  return GetWorldGamePackageStatResponseFromJSONTyped(json, false);
}

export function GetWorldGamePackageStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldGamePackageStatResponseDataFromJSON(json['data']),
  };
}

export function GetWorldGamePackageStatResponseToJSON(value?: GetWorldGamePackageStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldGamePackageStatResponseDataToJSON(value.data),
  };
}

