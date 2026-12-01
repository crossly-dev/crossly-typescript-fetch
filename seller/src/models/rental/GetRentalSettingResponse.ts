import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalSettingResponseData,
  GetRentalSettingResponseDataFromJSON,
  GetRentalSettingResponseDataFromJSONTyped,
  GetRentalSettingResponseDataToJSON,
} from './GetRentalSettingResponseData.ts';

export interface GetRentalSettingResponse {
  data: GetRentalSettingResponseData;
}

export function GetRentalSettingResponseFromJSON(json: any): GetRentalSettingResponse {
  return GetRentalSettingResponseFromJSONTyped(json, false);
}

export function GetRentalSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRentalSettingResponseDataFromJSON(json['data']),
  };
}

export function GetRentalSettingResponseToJSON(value?: GetRentalSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRentalSettingResponseDataToJSON(value.data),
  };
}

