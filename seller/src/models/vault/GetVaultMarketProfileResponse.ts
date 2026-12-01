import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProfileResponse {
  isPublic: boolean;
  showBuys: boolean;
  publicSince?: string | null;
  handle?: string | null;
  profileUrl?: string | null;
  followers: number;
}

export function GetVaultMarketProfileResponseFromJSON(json: any): GetVaultMarketProfileResponse {
  return GetVaultMarketProfileResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'isPublic': json['isPublic'],
    'showBuys': json['showBuys'],
    'publicSince': !exists(json, 'publicSince') ? undefined : json['publicSince'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'profileUrl': !exists(json, 'profileUrl') ? undefined : json['profileUrl'],
    'followers': json['followers'],
  };
}

export function GetVaultMarketProfileResponseToJSON(value?: GetVaultMarketProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'isPublic': value.isPublic,
    'showBuys': value.showBuys,
    'publicSince': value.publicSince,
    'handle': value.handle,
    'profileUrl': value.profileUrl,
    'followers': value.followers,
  };
}

