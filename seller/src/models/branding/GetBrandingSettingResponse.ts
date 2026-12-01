import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingSettingResponseData,
  GetBrandingSettingResponseDataFromJSON,
  GetBrandingSettingResponseDataFromJSONTyped,
  GetBrandingSettingResponseDataToJSON,
} from './GetBrandingSettingResponseData.ts';

export interface GetBrandingSettingResponse {
  data: GetBrandingSettingResponseData;
}

export function GetBrandingSettingResponseFromJSON(json: any): GetBrandingSettingResponse {
  return GetBrandingSettingResponseFromJSONTyped(json, false);
}

export function GetBrandingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandingSettingResponseDataFromJSON(json['data']),
  };
}

export function GetBrandingSettingResponseToJSON(value?: GetBrandingSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandingSettingResponseDataToJSON(value.data),
  };
}

