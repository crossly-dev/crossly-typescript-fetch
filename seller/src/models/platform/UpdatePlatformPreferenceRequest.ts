import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePlatformPreferenceRequest {
  freeListingTier?: number | null;
  respectFreeQuota?: boolean;
}

export function UpdatePlatformPreferenceRequestFromJSON(json: any): UpdatePlatformPreferenceRequest {
  return UpdatePlatformPreferenceRequestFromJSONTyped(json, false);
}

export function UpdatePlatformPreferenceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePlatformPreferenceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'freeListingTier': !exists(json, 'freeListingTier') ? undefined : json['freeListingTier'],
    'respectFreeQuota': !exists(json, 'respectFreeQuota') ? undefined : json['respectFreeQuota'],
  };
}

export function UpdatePlatformPreferenceRequestToJSON(value?: UpdatePlatformPreferenceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'freeListingTier': value.freeListingTier,
    'respectFreeQuota': value.respectFreeQuota,
  };
}

