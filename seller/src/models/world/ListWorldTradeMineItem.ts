import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTradeMineItemItems,
  ListWorldTradeMineItemItemsFromJSON,
  ListWorldTradeMineItemItemsFromJSONTyped,
  ListWorldTradeMineItemItemsToJSON,
} from './ListWorldTradeMineItemItems.ts';

export interface ListWorldTradeMineItem {
  id: string;
  status: string;
  createdAt: Date;
  items: Array<ListWorldTradeMineItemItems>;
}

export function ListWorldTradeMineItemFromJSON(json: any): ListWorldTradeMineItem {
  return ListWorldTradeMineItemFromJSONTyped(json, false);
}

export function ListWorldTradeMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'createdAt': (new Date(json['createdAt'])),
    'items': ((json['items'] as Array<any>).map(ListWorldTradeMineItemItemsFromJSON)),
  };
}

export function ListWorldTradeMineItemToJSON(value?: ListWorldTradeMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'createdAt': (value.createdAt.toISOString()),
    'items': ((value.items as Array<any>).map(ListWorldTradeMineItemItemsToJSON)),
  };
}

