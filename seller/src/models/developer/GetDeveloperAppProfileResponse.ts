import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppProfileResponseData,
  GetDeveloperAppProfileResponseDataFromJSON,
  GetDeveloperAppProfileResponseDataFromJSONTyped,
  GetDeveloperAppProfileResponseDataToJSON,
} from './GetDeveloperAppProfileResponseData.ts';

export interface GetDeveloperAppProfileResponse {
  data: GetDeveloperAppProfileResponseData;
}

export function GetDeveloperAppProfileResponseFromJSON(json: any): GetDeveloperAppProfileResponse {
  return GetDeveloperAppProfileResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeveloperAppProfileResponseDataFromJSON(json['data']),
  };
}

export function GetDeveloperAppProfileResponseToJSON(value?: GetDeveloperAppProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeveloperAppProfileResponseDataToJSON(value.data),
  };
}

