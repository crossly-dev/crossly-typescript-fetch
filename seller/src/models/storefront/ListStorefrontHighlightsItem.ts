import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItemItems,
  ListStorefrontHighlightsItemItemsFromJSON,
  ListStorefrontHighlightsItemItemsFromJSONTyped,
  ListStorefrontHighlightsItemItemsToJSON,
} from './ListStorefrontHighlightsItemItems.ts';

export interface ListStorefrontHighlightsItem {
  items: Array<ListStorefrontHighlightsItemItems>;
  id: string;
  storefrontId: string;
  title: string;
  /**
   * Custom cover, else the first item's media.
   */
  coverUrl?: string | null;
  position: number;
}

export function ListStorefrontHighlightsItemFromJSON(json: any): ListStorefrontHighlightsItem {
  return ListStorefrontHighlightsItemFromJSONTyped(json, false);
}

export function ListStorefrontHighlightsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(ListStorefrontHighlightsItemItemsFromJSON)),
    'id': json['id'],
    'storefrontId': json['storefrontId'],
    'title': json['title'],
    'coverUrl': !exists(json, 'coverUrl') ? undefined : json['coverUrl'],
    'position': json['position'],
  };
}

export function ListStorefrontHighlightsItemToJSON(value?: ListStorefrontHighlightsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(ListStorefrontHighlightsItemItemsToJSON)),
    'id': value.id,
    'storefrontId': value.storefrontId,
    'title': value.title,
    'coverUrl': value.coverUrl,
    'position': value.position,
  };
}

