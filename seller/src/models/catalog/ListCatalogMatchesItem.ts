import { exists, mapValues } from '../../runtime.ts';
import {
  ListCatalogMatchesItemItem,
  ListCatalogMatchesItemItemFromJSON,
  ListCatalogMatchesItemItemFromJSONTyped,
  ListCatalogMatchesItemItemToJSON,
} from './ListCatalogMatchesItemItem.ts';
import {
  ListCatalogMatchesItemProduct,
  ListCatalogMatchesItemProductFromJSON,
  ListCatalogMatchesItemProductFromJSONTyped,
  ListCatalogMatchesItemProductToJSON,
} from './ListCatalogMatchesItemProduct.ts';

export interface ListCatalogMatchesItem {
  id: string;
  inventoryItemId: string;
  status: string;
  source: string;
  score: number;
  /**
   * 0–1, null when either photo was never embedded.
   */
  imageCosine?: number | null;
  titleScore?: number | null;
  reasons: Array<string>;
  rank: number;
  createdAt: string;
  item: ListCatalogMatchesItemItem;
  product: ListCatalogMatchesItemProduct;
}

export function ListCatalogMatchesItemFromJSON(json: any): ListCatalogMatchesItem {
  return ListCatalogMatchesItemFromJSONTyped(json, false);
}

export function ListCatalogMatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCatalogMatchesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'inventoryItemId': json['inventoryItemId'],
    'status': json['status'],
    'source': json['source'],
    'score': json['score'],
    'imageCosine': !exists(json, 'imageCosine') ? undefined : json['imageCosine'],
    'titleScore': !exists(json, 'titleScore') ? undefined : json['titleScore'],
    'reasons': json['reasons'],
    'rank': json['rank'],
    'createdAt': json['createdAt'],
    'item': ListCatalogMatchesItemItemFromJSON(json['item']),
    'product': ListCatalogMatchesItemProductFromJSON(json['product']),
  };
}

export function ListCatalogMatchesItemToJSON(value?: ListCatalogMatchesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'inventoryItemId': value.inventoryItemId,
    'status': value.status,
    'source': value.source,
    'score': value.score,
    'imageCosine': value.imageCosine,
    'titleScore': value.titleScore,
    'reasons': value.reasons,
    'rank': value.rank,
    'createdAt': value.createdAt,
    'item': ListCatalogMatchesItemItemToJSON(value.item),
    'product': ListCatalogMatchesItemProductToJSON(value.product),
  };
}

