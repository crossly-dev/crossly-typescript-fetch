import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFollowFollowingItemPerson {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketFollowFollowingItemPersonFromJSON(json: any): ListVaultMarketFollowFollowingItemPerson {
  return ListVaultMarketFollowFollowingItemPersonFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFollowingItemPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFollowingItemPerson {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'displayName': json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'profileUrl': json['profileUrl'],
  };
}

export function ListVaultMarketFollowFollowingItemPersonToJSON(value?: ListVaultMarketFollowFollowingItemPerson | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'profileUrl': value.profileUrl,
  };
}

