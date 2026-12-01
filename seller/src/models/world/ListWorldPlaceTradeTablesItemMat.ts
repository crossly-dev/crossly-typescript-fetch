import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTradeTableBinderItem,
  ListWorldTradeTableBinderItemFromJSON,
  ListWorldTradeTableBinderItemFromJSONTyped,
  ListWorldTradeTableBinderItemToJSON,
} from './ListWorldTradeTableBinderItem.ts';

export interface ListWorldPlaceTradeTablesItemMat {
  seller: Array<ListWorldTradeTableBinderItem>;
  visitor: Array<ListWorldTradeTableBinderItem>;
}

export function ListWorldPlaceTradeTablesItemMatFromJSON(json: any): ListWorldPlaceTradeTablesItemMat {
  return ListWorldPlaceTradeTablesItemMatFromJSONTyped(json, false);
}

export function ListWorldPlaceTradeTablesItemMatFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemMat {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seller': ((json['seller'] as Array<any>).map(ListWorldTradeTableBinderItemFromJSON)),
    'visitor': ((json['visitor'] as Array<any>).map(ListWorldTradeTableBinderItemFromJSON)),
  };
}

export function ListWorldPlaceTradeTablesItemMatToJSON(value?: ListWorldPlaceTradeTablesItemMat | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seller': ((value.seller as Array<any>).map(ListWorldTradeTableBinderItemToJSON)),
    'visitor': ((value.visitor as Array<any>).map(ListWorldTradeTableBinderItemToJSON)),
  };
}

