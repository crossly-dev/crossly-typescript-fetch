import { exists, mapValues } from '../../runtime.ts';
import {
  GetPricingSettingResponseData,
  GetPricingSettingResponseDataFromJSON,
  GetPricingSettingResponseDataFromJSONTyped,
  GetPricingSettingResponseDataToJSON,
} from './GetPricingSettingResponseData.ts';

export interface GetPricingSettingResponse {
  data: GetPricingSettingResponseData;
}

export function GetPricingSettingResponseFromJSON(json: any): GetPricingSettingResponse {
  return GetPricingSettingResponseFromJSONTyped(json, false);
}

export function GetPricingSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetPricingSettingResponseDataFromJSON(json['data']),
  };
}

export function GetPricingSettingResponseToJSON(value?: GetPricingSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetPricingSettingResponseDataToJSON(value.data),
  };
}

