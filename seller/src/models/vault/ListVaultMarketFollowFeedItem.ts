import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketFollowFeedItemBy,
  ListVaultMarketFollowFeedItemByFromJSON,
  ListVaultMarketFollowFeedItemByFromJSONTyped,
  ListVaultMarketFollowFeedItemByToJSON,
} from './ListVaultMarketFollowFeedItemBy.ts';
import {
  ListVaultMarketFollowFeedItemExhibition,
  ListVaultMarketFollowFeedItemExhibitionFromJSON,
  ListVaultMarketFollowFeedItemExhibitionFromJSONTyped,
  ListVaultMarketFollowFeedItemExhibitionToJSON,
} from './ListVaultMarketFollowFeedItemExhibition.ts';
import {
  ListVaultMarketOpeningItemMark,
  ListVaultMarketOpeningItemMarkFromJSON,
  ListVaultMarketOpeningItemMarkFromJSONTyped,
  ListVaultMarketOpeningItemMarkToJSON,
} from './ListVaultMarketOpeningItemMark.ts';

export interface ListVaultMarketFollowFeedItem {
  id: string;
  kind: ListVaultMarketFollowFeedItemKindEnum;
  verb: string;
  at: string;
  by: ListVaultMarketFollowFeedItemBy;
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  mark: ListVaultMarketOpeningItemMark;
  exhibition?: ListVaultMarketFollowFeedItemExhibition | null;
  buyHref: string;
}

export enum ListVaultMarketFollowFeedItemKindEnum {
  Sale = 'sale',
  Deposit = 'deposit',
  Buy = 'buy',
  HallLoan = 'hall_loan'
}

export function ListVaultMarketFollowFeedItemFromJSON(json: any): ListVaultMarketFollowFeedItem {
  return ListVaultMarketFollowFeedItemFromJSONTyped(json, false);
}

export function ListVaultMarketFollowFeedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketFollowFeedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'verb': json['verb'],
    'at': json['at'],
    'by': ListVaultMarketFollowFeedItemByFromJSON(json['by']),
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
    'exhibition': !exists(json, 'exhibition') ? undefined : ListVaultMarketFollowFeedItemExhibitionFromJSON(json['exhibition']),
    'buyHref': json['buyHref'],
  };
}

export function ListVaultMarketFollowFeedItemToJSON(value?: ListVaultMarketFollowFeedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'verb': value.verb,
    'at': value.at,
    'by': ListVaultMarketFollowFeedItemByToJSON(value.by),
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
    'exhibition': ListVaultMarketFollowFeedItemExhibitionToJSON(value.exhibition),
    'buyHref': value.buyHref,
  };
}

