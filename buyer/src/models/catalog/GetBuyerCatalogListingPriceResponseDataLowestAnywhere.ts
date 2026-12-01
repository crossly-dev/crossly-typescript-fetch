import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
  platforms: Array<string>;
  platformNames?: Array<string> | null;
}

export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSON(json: any): GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
  return GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseDataLowestAnywhere {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'platformNames': !exists(json, 'platformNames') ? undefined : json['platformNames'],
  };
}

export function GetBuyerCatalogListingPriceResponseDataLowestAnywhereToJSON(value?: GetBuyerCatalogListingPriceResponseDataLowestAnywhere | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'platformNames': value.platformNames,
  };
}

