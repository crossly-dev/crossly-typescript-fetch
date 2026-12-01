import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentSettingResponseData,
  GetStorefrontConsignmentSettingResponseDataFromJSON,
  GetStorefrontConsignmentSettingResponseDataFromJSONTyped,
  GetStorefrontConsignmentSettingResponseDataToJSON,
} from './GetStorefrontConsignmentSettingResponseData.ts';

export interface GetStorefrontConsignmentSettingResponse {
  data: GetStorefrontConsignmentSettingResponseData;
}

export function GetStorefrontConsignmentSettingResponseFromJSON(json: any): GetStorefrontConsignmentSettingResponse {
  return GetStorefrontConsignmentSettingResponseFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontConsignmentSettingResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontConsignmentSettingResponseToJSON(value?: GetStorefrontConsignmentSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontConsignmentSettingResponseDataToJSON(value.data),
  };
}

