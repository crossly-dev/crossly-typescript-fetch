import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceTradeTablesItemCash {
  cents: number;
  payer?: ListWorldPlaceTradeTablesItemCashPayerEnum;
}

export enum ListWorldPlaceTradeTablesItemCashPayerEnum {
  Seller = 'seller',
  Visitor = 'visitor'
}

export function ListWorldPlaceTradeTablesItemCashFromJSON(json: any): ListWorldPlaceTradeTablesItemCash {
  return ListWorldPlaceTradeTablesItemCashFromJSONTyped(json, false);
}

export function ListWorldPlaceTradeTablesItemCashFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceTradeTablesItemCash {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'payer': !exists(json, 'payer') ? undefined : json['payer'],
  };
}

export function ListWorldPlaceTradeTablesItemCashToJSON(value?: ListWorldPlaceTradeTablesItemCash | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'payer': value.payer,
  };
}

