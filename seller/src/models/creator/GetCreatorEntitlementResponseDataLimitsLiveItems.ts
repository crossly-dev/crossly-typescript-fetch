import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorEntitlementResponseDataLimitsLiveItems {
  /**
   * null = unlimited
   */
  limit?: number | null;
  used?: number;
  /**
   * null = unlimited
   */
  remaining?: number | null;
}

export function GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSON(json: any): GetCreatorEntitlementResponseDataLimitsLiveItems {
  return GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSONTyped(json, false);
}

export function GetCreatorEntitlementResponseDataLimitsLiveItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponseDataLimitsLiveItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limit': !exists(json, 'limit') ? undefined : json['limit'],
    'used': !exists(json, 'used') ? undefined : json['used'],
    'remaining': !exists(json, 'remaining') ? undefined : json['remaining'],
  };
}

export function GetCreatorEntitlementResponseDataLimitsLiveItemsToJSON(value?: GetCreatorEntitlementResponseDataLimitsLiveItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limit': value.limit,
    'used': value.used,
    'remaining': value.remaining,
  };
}

