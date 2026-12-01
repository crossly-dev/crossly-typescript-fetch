import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontPolicyFromTermResponseDataPreset,
  CreateStorefrontPolicyFromTermResponseDataPresetFromJSON,
  CreateStorefrontPolicyFromTermResponseDataPresetFromJSONTyped,
  CreateStorefrontPolicyFromTermResponseDataPresetToJSON,
} from './CreateStorefrontPolicyFromTermResponseDataPreset.ts';
import {
  UpdateStorefrontSettingResponseDataStorePolicies,
  UpdateStorefrontSettingResponseDataStorePoliciesFromJSON,
  UpdateStorefrontSettingResponseDataStorePoliciesFromJSONTyped,
  UpdateStorefrontSettingResponseDataStorePoliciesToJSON,
} from './UpdateStorefrontSettingResponseDataStorePolicies.ts';

export interface CreateStorefrontPolicyFromTermResponseData {
  preset: CreateStorefrontPolicyFromTermResponseDataPreset;
  policies: UpdateStorefrontSettingResponseDataStorePolicies;
}

export function CreateStorefrontPolicyFromTermResponseDataFromJSON(json: any): CreateStorefrontPolicyFromTermResponseData {
  return CreateStorefrontPolicyFromTermResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontPolicyFromTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontPolicyFromTermResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': CreateStorefrontPolicyFromTermResponseDataPresetFromJSON(json['preset']),
    'policies': UpdateStorefrontSettingResponseDataStorePoliciesFromJSON(json['policies']),
  };
}

export function CreateStorefrontPolicyFromTermResponseDataToJSON(value?: CreateStorefrontPolicyFromTermResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': CreateStorefrontPolicyFromTermResponseDataPresetToJSON(value.preset),
    'policies': UpdateStorefrontSettingResponseDataStorePoliciesToJSON(value.policies),
  };
}

