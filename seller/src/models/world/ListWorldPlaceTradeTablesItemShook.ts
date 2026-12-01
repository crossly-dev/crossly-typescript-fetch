import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceTradeTablesItemShook {
  seller: boolean;
  visitor: boolean;
}

export function ListWorldPlaceTradeTablesItemShookFromJSON(json: any): ListWorldPlaceTradeTablesItemShook {
  return ListWorldPlaceTradeTablesItemShookFromJSONTyped(json, false);
}

export function ListWorldPlaceTradeTablesItemShookFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemShook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seller': json['seller'],
    'visitor': json['visitor'],
  };
}

export function ListWorldPlaceTradeTablesItemShookToJSON(value?: ListWorldPlaceTradeTablesItemShook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seller': value.seller,
    'visitor': value.visitor,
  };
}

