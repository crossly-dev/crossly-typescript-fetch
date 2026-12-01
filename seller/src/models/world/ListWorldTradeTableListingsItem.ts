import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldTradeTableListingsItem {
  id: string;
  items: Array<string>;
}

export function ListWorldTradeTableListingsItemFromJSON(json: any): ListWorldTradeTableListingsItem {
  return ListWorldTradeTableListingsItemFromJSONTyped(json, false);
}

export function ListWorldTradeTableListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeTableListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'items': json['items'],
  };
}

export function ListWorldTradeTableListingsItemToJSON(value?: ListWorldTradeTableListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'items': value.items,
  };
}

