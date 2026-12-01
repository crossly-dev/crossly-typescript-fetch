import { exists, mapValues } from '../../runtime.ts';
import {
  ListShowroomItemSearchItemBadgesItem,
  ListShowroomItemSearchItemBadgesItemFromJSON,
  ListShowroomItemSearchItemBadgesItemFromJSONTyped,
  ListShowroomItemSearchItemBadgesItemToJSON,
} from './ListShowroomItemSearchItemBadgesItem.ts';

export interface ListShowroomItemSearchItem {
  id: string;
  title: string;
  imageUrl?: string | null;
  sku?: string | null;
  priceCents?: number | null;
  listingId?: string | null;
  badges: Array<ListShowroomItemSearchItemBadgesItem>;
}

export function ListShowroomItemSearchItemFromJSON(json: any): ListShowroomItemSearchItem {
  return ListShowroomItemSearchItemFromJSONTyped(json, false);
}

export function ListShowroomItemSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomItemSearchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'badges': ((json['badges'] as Array<any>).map(ListShowroomItemSearchItemBadgesItemFromJSON)),
  };
}

export function ListShowroomItemSearchItemToJSON(value?: ListShowroomItemSearchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'sku': value.sku,
    'priceCents': value.priceCents,
    'listingId': value.listingId,
    'badges': ((value.badges as Array<any>).map(ListShowroomItemSearchItemBadgesItemToJSON)),
  };
}

