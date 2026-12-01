import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionResponseProduct,
  GetVaultMarketOptionResponseProductFromJSON,
  GetVaultMarketOptionResponseProductFromJSONTyped,
  GetVaultMarketOptionResponseProductToJSON,
} from './GetVaultMarketOptionResponseProduct.ts';
import {
  GetVaultMarketOptionResponseRuleBook,
  GetVaultMarketOptionResponseRuleBookFromJSON,
  GetVaultMarketOptionResponseRuleBookFromJSONTyped,
  GetVaultMarketOptionResponseRuleBookToJSON,
} from './GetVaultMarketOptionResponseRuleBook.ts';
import {
  GetVaultMarketOptionResponseVenue,
  GetVaultMarketOptionResponseVenueFromJSON,
  GetVaultMarketOptionResponseVenueFromJSONTyped,
  GetVaultMarketOptionResponseVenueToJSON,
} from './GetVaultMarketOptionResponseVenue.ts';
import {
  ListVaultMarketOptionSeriesItem,
  ListVaultMarketOptionSeriesItemFromJSON,
  ListVaultMarketOptionSeriesItemFromJSONTyped,
  ListVaultMarketOptionSeriesItemToJSON,
} from './ListVaultMarketOptionSeriesItem.ts';

export interface GetVaultMarketOptionResponse {
  venue: GetVaultMarketOptionResponseVenue;
  series: Array<ListVaultMarketOptionSeriesItem>;
  ruleBook?: GetVaultMarketOptionResponseRuleBook | null;
  product: GetVaultMarketOptionResponseProduct;
}

export function GetVaultMarketOptionResponseFromJSON(json: any): GetVaultMarketOptionResponse {
  return GetVaultMarketOptionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': GetVaultMarketOptionResponseVenueFromJSON(json['venue']),
    'series': ((json['series'] as Array<any>).map(ListVaultMarketOptionSeriesItemFromJSON)),
    'ruleBook': !exists(json, 'ruleBook') ? undefined : GetVaultMarketOptionResponseRuleBookFromJSON(json['ruleBook']),
    'product': GetVaultMarketOptionResponseProductFromJSON(json['product']),
  };
}

export function GetVaultMarketOptionResponseToJSON(value?: GetVaultMarketOptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': GetVaultMarketOptionResponseVenueToJSON(value.venue),
    'series': ((value.series as Array<any>).map(ListVaultMarketOptionSeriesItemToJSON)),
    'ruleBook': GetVaultMarketOptionResponseRuleBookToJSON(value.ruleBook),
    'product': GetVaultMarketOptionResponseProductToJSON(value.product),
  };
}

