import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataResolvedPlatforms {
  platform: string;
  username?: string | null;
  shopUrl?: string | null;
  /**
   * Set when a team owner's account feeds it ("with Jo's Kicks").
   */
  viaOwnerHandle?: string | null;
  /**
   * Per-platform stats keyed by statRefId (platforms block).
   */
  stats?: { [key: string]: any; } | null;
}

export function GetSellerProfileResponseDataResolvedPlatformsFromJSON(json: any): GetSellerProfileResponseDataResolvedPlatforms {
  return GetSellerProfileResponseDataResolvedPlatformsFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedPlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPlatforms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'shopUrl': !exists(json, 'shopUrl') ? undefined : json['shopUrl'],
    'viaOwnerHandle': !exists(json, 'viaOwnerHandle') ? undefined : json['viaOwnerHandle'],
    'stats': !exists(json, 'stats') ? undefined : json['stats'],
  };
}

export function GetSellerProfileResponseDataResolvedPlatformsToJSON(value?: GetSellerProfileResponseDataResolvedPlatforms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'username': value.username,
    'shopUrl': value.shopUrl,
    'viaOwnerHandle': value.viaOwnerHandle,
    'stats': value.stats,
  };
}

