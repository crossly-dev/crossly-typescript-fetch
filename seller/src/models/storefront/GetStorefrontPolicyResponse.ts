import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontSettingResponseDataStorePolicies,
  UpdateStorefrontSettingResponseDataStorePoliciesFromJSON,
  UpdateStorefrontSettingResponseDataStorePoliciesFromJSONTyped,
  UpdateStorefrontSettingResponseDataStorePoliciesToJSON,
} from './UpdateStorefrontSettingResponseDataStorePolicies.ts';

export interface GetStorefrontPolicyResponse {
  data: UpdateStorefrontSettingResponseDataStorePolicies;
}

export function GetStorefrontPolicyResponseFromJSON(json: any): GetStorefrontPolicyResponse {
  return GetStorefrontPolicyResponseFromJSONTyped(json, false);
}

export function GetStorefrontPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontPolicyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateStorefrontSettingResponseDataStorePoliciesFromJSON(json['data']),
  };
}

export function GetStorefrontPolicyResponseToJSON(value?: GetStorefrontPolicyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateStorefrontSettingResponseDataStorePoliciesToJSON(value.data),
  };
}

