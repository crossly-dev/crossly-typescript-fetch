import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketFollowFeedItemExhibition {
  key: string;
  title: string;
}

export function ListVaultMarketFollowFeedItemExhibitionFromJSON(json: any): ListVaultMarketFollowFeedItemExhibition {
  return ListVaultMarketFollowFeedItemExhibitionFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFeedItemExhibitionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedItemExhibition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
  };
}

export function ListVaultMarketFollowFeedItemExhibitionToJSON(value?: ListVaultMarketFollowFeedItemExhibition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
  };
}

