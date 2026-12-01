import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBrandingEventSettingRequest {
  config: { [key: string]: any; };
  tiers?: Array<any>;
}

export function UpdateBrandingEventSettingRequestFromJSON(json: any): UpdateBrandingEventSettingRequest {
  return UpdateBrandingEventSettingRequestFromJSONTyped(json, false);
}

export function UpdateBrandingEventSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'config': json['config'],
    'tiers': !exists(json, 'tiers') ? undefined : json['tiers'],
  };
}

export function UpdateBrandingEventSettingRequestToJSON(value?: UpdateBrandingEventSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'config': value.config,
    'tiers': value.tiers,
  };
}

