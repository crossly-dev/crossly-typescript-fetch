import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemOwner {
  handle: any | null;
  displayName: string;
  avatarUrl?: any | null;
  profileUrl: any | null;
}

export function ListVaultMarketShareCardsItemOwnerFromJSON(json: any): ListVaultMarketShareCardsItemOwner {
  return ListVaultMarketShareCardsItemOwnerFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemOwner {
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

export function ListVaultMarketShareCardsItemOwnerToJSON(value?: ListVaultMarketShareCardsItemOwner | null): any {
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

