import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingPriceResponseDataLowestAnywhere,
  GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSON,
  GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSONTyped,
  GetBuyerCatalogListingPriceResponseDataLowestAnywhereToJSON,
} from './GetBuyerCatalogListingPriceResponseDataLowestAnywhere.ts';
import {
  GetBuyerCatalogListingPriceResponseDataPriceCheck,
  GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSON,
  GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSONTyped,
  GetBuyerCatalogListingPriceResponseDataPriceCheckToJSON,
} from './GetBuyerCatalogListingPriceResponseDataPriceCheck.ts';
import {
  GetBuyerCatalogListingPriceResponseDataPriceMatch,
  GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSON,
  GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSONTyped,
  GetBuyerCatalogListingPriceResponseDataPriceMatchToJSON,
} from './GetBuyerCatalogListingPriceResponseDataPriceMatch.ts';

export interface GetBuyerCatalogListingPriceResponseData {
  priceCents: number;
  priceMatch?: GetBuyerCatalogListingPriceResponseDataPriceMatch | null;
  lowestAnywhere?: GetBuyerCatalogListingPriceResponseDataLowestAnywhere | null;
  priceProtectionDays?: number | null;
  priceCheck?: GetBuyerCatalogListingPriceResponseDataPriceCheck | null;
}

export function GetBuyerCatalogListingPriceResponseDataFromJSON(json: any): GetBuyerCatalogListingPriceResponseData {
  return GetBuyerCatalogListingPriceResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingPriceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'priceMatch': !exists(json, 'priceMatch') ? undefined : GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSON(json['priceMatch']),
    'lowestAnywhere': !exists(json, 'lowestAnywhere') ? undefined : GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSON(json['lowestAnywhere']),
    'priceProtectionDays': !exists(json, 'priceProtectionDays') ? undefined : json['priceProtectionDays'],
    'priceCheck': !exists(json, 'priceCheck') ? undefined : GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSON(json['priceCheck']),
  };
}

export function GetBuyerCatalogListingPriceResponseDataToJSON(value?: GetBuyerCatalogListingPriceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'priceMatch': GetBuyerCatalogListingPriceResponseDataPriceMatchToJSON(value.priceMatch),
    'lowestAnywhere': GetBuyerCatalogListingPriceResponseDataLowestAnywhereToJSON(value.lowestAnywhere),
    'priceProtectionDays': value.priceProtectionDays,
    'priceCheck': GetBuyerCatalogListingPriceResponseDataPriceCheckToJSON(value.priceCheck),
  };
}

