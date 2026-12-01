import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFollowCopyWatchItemPerson {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketFollowCopyWatchItemPersonFromJSON(json: any): ListVaultMarketFollowCopyWatchItemPerson {
  return ListVaultMarketFollowCopyWatchItemPersonFromJSONTyped(json, false);
}

export function ListVaultMarketFollowCopyWatchItemPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchItemPerson {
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

export function ListVaultMarketFollowCopyWatchItemPersonToJSON(value?: ListVaultMarketFollowCopyWatchItemPerson | null): any {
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

