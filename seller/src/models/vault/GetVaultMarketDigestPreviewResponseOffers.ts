import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDigestPreviewResponseOffers {
  bookKey: string;
  name?: string | null;
  bestBidCents: number;
}

export function GetVaultMarketDigestPreviewResponseOffersFromJSON(json: any): GetVaultMarketDigestPreviewResponseOffers {
  return GetVaultMarketDigestPreviewResponseOffersFromJSONTyped(json, false);
}

export function GetVaultMarketDigestPreviewResponseOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponseOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'bestBidCents': json['bestBidCents'],
  };
}

export function GetVaultMarketDigestPreviewResponseOffersToJSON(value?: GetVaultMarketDigestPreviewResponseOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'bestBidCents': value.bestBidCents,
  };
}

