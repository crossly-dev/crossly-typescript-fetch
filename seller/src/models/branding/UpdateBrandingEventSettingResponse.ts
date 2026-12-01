import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBrandingEventSettingResponseData,
  UpdateBrandingEventSettingResponseDataFromJSON,
  UpdateBrandingEventSettingResponseDataFromJSONTyped,
  UpdateBrandingEventSettingResponseDataToJSON,
} from './UpdateBrandingEventSettingResponseData.ts';

export interface UpdateBrandingEventSettingResponse {
  data: UpdateBrandingEventSettingResponseData;
}

export function UpdateBrandingEventSettingResponseFromJSON(json: any): UpdateBrandingEventSettingResponse {
  return UpdateBrandingEventSettingResponseFromJSONTyped(json, false);
}

export function UpdateBrandingEventSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBrandingEventSettingResponseDataFromJSON(json['data']),
  };
}

export function UpdateBrandingEventSettingResponseToJSON(value?: UpdateBrandingEventSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBrandingEventSettingResponseDataToJSON(value.data),
  };
}

