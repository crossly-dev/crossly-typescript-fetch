import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceOffersItemMarket {
  skuId: string;
  name: string;
  lowestAskCents?: number | null;
  lastSaleCents?: number | null;
}

export function ListWorldPlaceOffersItemMarketFromJSON(json: any): ListWorldPlaceOffersItemMarket {
  return ListWorldPlaceOffersItemMarketFromJSONTyped(json, false);
}

export function ListWorldPlaceOffersItemMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceOffersItemMarket {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'name': json['name'],
    'lowestAskCents': !exists(json, 'lowestAskCents') ? undefined : json['lowestAskCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
  };
}

export function ListWorldPlaceOffersItemMarketToJSON(value?: ListWorldPlaceOffersItemMarket | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'name': value.name,
    'lowestAskCents': value.lowestAskCents,
    'lastSaleCents': value.lastSaleCents,
  };
}

