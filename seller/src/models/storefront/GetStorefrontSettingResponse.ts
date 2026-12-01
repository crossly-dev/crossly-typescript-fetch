import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontSettingResponseData,
  UpdateStorefrontSettingResponseDataFromJSON,
  UpdateStorefrontSettingResponseDataFromJSONTyped,
  UpdateStorefrontSettingResponseDataToJSON,
} from './UpdateStorefrontSettingResponseData.ts';

export interface GetStorefrontSettingResponse {
  data?: UpdateStorefrontSettingResponseData | null;
}

export function GetStorefrontSettingResponseFromJSON(json: any): GetStorefrontSettingResponse {
  return GetStorefrontSettingResponseFromJSONTyped(json, false);
}

export function GetStorefrontSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : UpdateStorefrontSettingResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontSettingResponseToJSON(value?: GetStorefrontSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateStorefrontSettingResponseDataToJSON(value.data),
  };
}

