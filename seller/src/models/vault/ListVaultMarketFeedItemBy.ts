import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFeedItemBy {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketFeedItemByFromJSON(json: any): ListVaultMarketFeedItemBy {
  return ListVaultMarketFeedItemByFromJSONTyped(json, false);
}

export function ListVaultMarketFeedItemByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFeedItemBy {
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

export function ListVaultMarketFeedItemByToJSON(value?: ListVaultMarketFeedItemBy | null): any {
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

