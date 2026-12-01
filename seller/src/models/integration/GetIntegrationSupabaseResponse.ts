import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationSupabaseResponseData,
  GetIntegrationSupabaseResponseDataFromJSON,
  GetIntegrationSupabaseResponseDataFromJSONTyped,
  GetIntegrationSupabaseResponseDataToJSON,
} from './GetIntegrationSupabaseResponseData.ts';

export interface GetIntegrationSupabaseResponse {
  data: GetIntegrationSupabaseResponseData;
}

export function GetIntegrationSupabaseResponseFromJSON(json: any): GetIntegrationSupabaseResponse {
  return GetIntegrationSupabaseResponseFromJSONTyped(json, false);
}

export function GetIntegrationSupabaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetIntegrationSupabaseResponseDataFromJSON(json['data']),
  };
}

export function GetIntegrationSupabaseResponseToJSON(value?: GetIntegrationSupabaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetIntegrationSupabaseResponseDataToJSON(value.data),
  };
}

