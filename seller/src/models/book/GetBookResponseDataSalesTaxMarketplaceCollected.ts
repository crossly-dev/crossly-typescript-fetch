import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataSalesTaxMarketplaceCollected {
  platform: string;
  cents: number;
}

export function GetBookResponseDataSalesTaxMarketplaceCollectedFromJSON(json: any): GetBookResponseDataSalesTaxMarketplaceCollected {
  return GetBookResponseDataSalesTaxMarketplaceCollectedFromJSONTyped(json, false);
}

export function GetBookResponseDataSalesTaxMarketplaceCollectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataSalesTaxMarketplaceCollected {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'cents': json['cents'],
  };
}

export function GetBookResponseDataSalesTaxMarketplaceCollectedToJSON(value?: GetBookResponseDataSalesTaxMarketplaceCollected | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'cents': value.cents,
  };
}

