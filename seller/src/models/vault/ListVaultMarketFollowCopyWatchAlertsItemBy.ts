import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFollowCopyWatchAlertsItemBy {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketFollowCopyWatchAlertsItemByFromJSON(json: any): ListVaultMarketFollowCopyWatchAlertsItemBy {
  return ListVaultMarketFollowCopyWatchAlertsItemByFromJSONTyped(json, false);
}

export function ListVaultMarketFollowCopyWatchAlertsItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowCopyWatchAlertsItemBy {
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

export function ListVaultMarketFollowCopyWatchAlertsItemByToJSON(value?: ListVaultMarketFollowCopyWatchAlertsItemBy | null): any {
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

