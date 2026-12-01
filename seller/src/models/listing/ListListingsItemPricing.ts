import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingsItemPricingAvgAsking,
  ListListingsItemPricingAvgAskingFromJSON,
  ListListingsItemPricingAvgAskingFromJSONTyped,
  ListListingsItemPricingAvgAskingToJSON,
} from './ListListingsItemPricingAvgAsking.ts';
import {
  ListListingsItemPricingByPlatform,
  ListListingsItemPricingByPlatformFromJSON,
  ListListingsItemPricingByPlatformFromJSONTyped,
  ListListingsItemPricingByPlatformToJSON,
} from './ListListingsItemPricingByPlatform.ts';

export interface ListListingsItemPricing {
  avgAsking?: ListListingsItemPricingAvgAsking | null;
  avgSale?: ListListingsItemPricingAvgAsking | null;
  /**
   * The asking price per marketplace (the dashboard grid's pinned "<platform> price" columns,
   * shared listings-grid-layout.ts). Only when the caller asks for it (`rowPricingFor` opts.byPlatform):
   * the public v1 list keeps its two averages.
   */
  byPlatform?: Array<ListListingsItemPricingByPlatform> | null;
}

export function ListListingsItemPricingFromJSON(json: any): ListListingsItemPricing {
  return ListListingsItemPricingFromJSONTyped(json, false);
}

export function ListListingsItemPricingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingsItemPricing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'avgAsking': !exists(json, 'avgAsking') ? undefined : ListListingsItemPricingAvgAskingFromJSON(json['avgAsking']),
    'avgSale': !exists(json, 'avgSale') ? undefined : ListListingsItemPricingAvgAskingFromJSON(json['avgSale']),
    'byPlatform': !exists(json, 'byPlatform') ? undefined : (json['byPlatform'] === null ? null : (json['byPlatform'] as Array<any>).map(ListListingsItemPricingByPlatformFromJSON)),
  };
}

export function ListListingsItemPricingToJSON(value?: ListListingsItemPricing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'avgAsking': ListListingsItemPricingAvgAskingToJSON(value.avgAsking),
    'avgSale': ListListingsItemPricingAvgAskingToJSON(value.avgSale),
    'byPlatform': value.byPlatform === undefined ? undefined : (value.byPlatform === null ? null : (value.byPlatform as Array<any>).map(ListListingsItemPricingByPlatformToJSON)),
  };
}

