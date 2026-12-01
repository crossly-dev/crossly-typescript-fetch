import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPreferenceResponseDataBrands,
  GetBuyerPreferenceResponseDataBrandsFromJSON,
  GetBuyerPreferenceResponseDataBrandsFromJSONTyped,
  GetBuyerPreferenceResponseDataBrandsToJSON,
} from './GetBuyerPreferenceResponseDataBrands.ts';
import {
  GetBuyerPreferenceResponseDataPriceBand,
  GetBuyerPreferenceResponseDataPriceBandFromJSON,
  GetBuyerPreferenceResponseDataPriceBandFromJSONTyped,
  GetBuyerPreferenceResponseDataPriceBandToJSON,
} from './GetBuyerPreferenceResponseDataPriceBand.ts';
import {
  GetBuyerPreferenceResponseDataRetailers,
  GetBuyerPreferenceResponseDataRetailersFromJSON,
  GetBuyerPreferenceResponseDataRetailersFromJSONTyped,
  GetBuyerPreferenceResponseDataRetailersToJSON,
} from './GetBuyerPreferenceResponseDataRetailers.ts';

export interface GetBuyerPreferenceResponseData {
  /**
   * Retailers they shop, most-seen first.
   */
  retailers: Array<GetBuyerPreferenceResponseDataRetailers>;
  /**
   * What they look at, by catalog brand where we could resolve one.
   */
  brands: Array<GetBuyerPreferenceResponseDataBrands>;
  priceBand?: GetBuyerPreferenceResponseDataPriceBand | null;
  /**
   * How much of what they want we can actually supply.
   */
  matchRate?: number | null;
  observations: number;
}

export function GetBuyerPreferenceResponseDataFromJSON(json: any): GetBuyerPreferenceResponseData {
  return GetBuyerPreferenceResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPreferenceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'retailers': ((json['retailers'] as Array<any>).map(GetBuyerPreferenceResponseDataRetailersFromJSON)),
    'brands': ((json['brands'] as Array<any>).map(GetBuyerPreferenceResponseDataBrandsFromJSON)),
    'priceBand': !exists(json, 'priceBand') ? undefined : GetBuyerPreferenceResponseDataPriceBandFromJSON(json['priceBand']),
    'matchRate': !exists(json, 'matchRate') ? undefined : json['matchRate'],
    'observations': json['observations'],
  };
}

export function GetBuyerPreferenceResponseDataToJSON(value?: GetBuyerPreferenceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'retailers': ((value.retailers as Array<any>).map(GetBuyerPreferenceResponseDataRetailersToJSON)),
    'brands': ((value.brands as Array<any>).map(GetBuyerPreferenceResponseDataBrandsToJSON)),
    'priceBand': GetBuyerPreferenceResponseDataPriceBandToJSON(value.priceBand),
    'matchRate': value.matchRate,
    'observations': value.observations,
  };
}

