import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileResponseData,
  GetProfileResponseDataFromJSON,
  GetProfileResponseDataFromJSONTyped,
  GetProfileResponseDataToJSON,
} from './GetProfileResponseData.ts';

export interface GetProfileResponse {
  data: GetProfileResponseData;
}

export function GetProfileResponseFromJSON(json: any): GetProfileResponse {
  return GetProfileResponseFromJSONTyped(json, false);
}

export function GetProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetProfileResponseDataFromJSON(json['data']),
  };
}

export function GetProfileResponseToJSON(value?: GetProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetProfileResponseDataToJSON(value.data),
  };
}

