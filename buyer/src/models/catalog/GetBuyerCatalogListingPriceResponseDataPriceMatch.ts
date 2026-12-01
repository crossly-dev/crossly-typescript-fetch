import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingPriceResponseDataPriceMatch {
  listPriceCents: number;
  platform: string;
  platformName?: string | null;
}

export function GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSON(json: any): GetBuyerCatalogListingPriceResponseDataPriceMatch {
  return GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingPriceResponseDataPriceMatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseDataPriceMatch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listPriceCents': json['listPriceCents'],
    'platform': json['platform'],
    'platformName': !exists(json, 'platformName') ? undefined : json['platformName'],
  };
}

export function GetBuyerCatalogListingPriceResponseDataPriceMatchToJSON(value?: GetBuyerCatalogListingPriceResponseDataPriceMatch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listPriceCents': value.listPriceCents,
    'platform': value.platform,
    'platformName': value.platformName,
  };
}

