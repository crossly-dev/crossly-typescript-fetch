import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPackageResponseData,
  GetWorldPackageResponseDataFromJSON,
  GetWorldPackageResponseDataFromJSONTyped,
  GetWorldPackageResponseDataToJSON,
} from './GetWorldPackageResponseData.ts';

export interface GetWorldPackageResponse {
  data: GetWorldPackageResponseData;
}

export function GetWorldPackageResponseFromJSON(json: any): GetWorldPackageResponse {
  return GetWorldPackageResponseFromJSONTyped(json, false);
}

export function GetWorldPackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPackageResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPackageResponseToJSON(value?: GetWorldPackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPackageResponseDataToJSON(value.data),
  };
}

