import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPackageVersionResponseData,
  GetWorldPackageVersionResponseDataFromJSON,
  GetWorldPackageVersionResponseDataFromJSONTyped,
  GetWorldPackageVersionResponseDataToJSON,
} from './GetWorldPackageVersionResponseData.ts';

export interface GetWorldPackageVersionResponse {
  data: GetWorldPackageVersionResponseData;
}

export function GetWorldPackageVersionResponseFromJSON(json: any): GetWorldPackageVersionResponse {
  return GetWorldPackageVersionResponseFromJSONTyped(json, false);
}

export function GetWorldPackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPackageVersionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPackageVersionResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPackageVersionResponseToJSON(value?: GetWorldPackageVersionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPackageVersionResponseDataToJSON(value.data),
  };
}

