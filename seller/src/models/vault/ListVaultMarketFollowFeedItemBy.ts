import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFollowFeedItemBy {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketFollowFeedItemByFromJSON(json: any): ListVaultMarketFollowFeedItemBy {
  return ListVaultMarketFollowFeedItemByFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFeedItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedItemBy {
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

export function ListVaultMarketFollowFeedItemByToJSON(value?: ListVaultMarketFollowFeedItemBy | null): any {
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

