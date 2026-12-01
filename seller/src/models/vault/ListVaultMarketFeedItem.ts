import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFeedItemBy,
  ListVaultMarketFeedItemByFromJSON,
  ListVaultMarketFeedItemByFromJSONTyped,
  ListVaultMarketFeedItemByToJSON,
} from './ListVaultMarketFeedItemBy.ts';
import {
  ListVaultMarketOpeningItemMark,
  ListVaultMarketOpeningItemMarkFromJSON,
  ListVaultMarketOpeningItemMarkFromJSONTyped,
  ListVaultMarketOpeningItemMarkToJSON,
} from './ListVaultMarketOpeningItemMark.ts';

export interface ListVaultMarketFeedItem {
  id: string;
  at: string;
  by: ListVaultMarketFeedItemBy;
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  mark: ListVaultMarketOpeningItemMark;
  buyHref: string;
}

export function ListVaultMarketFeedItemFromJSON(json: any): ListVaultMarketFeedItem {
  return ListVaultMarketFeedItemFromJSONTyped(json, false);
}

export function ListVaultMarketFeedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFeedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'at': json['at'],
    'by': ListVaultMarketFeedItemByFromJSON(json['by']),
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
    'buyHref': json['buyHref'],
  };
}

export function ListVaultMarketFeedItemToJSON(value?: ListVaultMarketFeedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'at': value.at,
    'by': ListVaultMarketFeedItemByToJSON(value.by),
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
    'buyHref': value.buyHref,
  };
}

