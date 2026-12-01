import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontSettingResponseData,
  UpdateStorefrontSettingResponseDataFromJSON,
  UpdateStorefrontSettingResponseDataFromJSONTyped,
  UpdateStorefrontSettingResponseDataToJSON,
} from './UpdateStorefrontSettingResponseData.ts';

export interface UpdateStorefrontSettingResponse {
  data?: UpdateStorefrontSettingResponseData | null;
}

export function UpdateStorefrontSettingResponseFromJSON(json: any): UpdateStorefrontSettingResponse {
  return UpdateStorefrontSettingResponseFromJSONTyped(json, false);
}

export function UpdateStorefrontSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : UpdateStorefrontSettingResponseDataFromJSON(json['data']),
  };
}

export function UpdateStorefrontSettingResponseToJSON(value?: UpdateStorefrontSettingResponse | null): any {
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

