import { exists, mapValues } from '../../runtime.ts';
export interface GetNftMarketListingResponseListings {
  id: string;
  cosmeticId: string;
  cosmeticName: string;
  previewImageUrl?: string | null;
  priceCents: number;
  sellerUserId?: string | null;
  createdAt: Date;
}

export function GetNftMarketListingResponseListingsFromJSON(json: any): GetNftMarketListingResponseListings {
  return GetNftMarketListingResponseListingsFromJSONTyped(json, false);
}

export function GetNftMarketListingResponseListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNftMarketListingResponseListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'cosmeticId': json['cosmeticId'],
    'cosmeticName': json['cosmeticName'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'priceCents': json['priceCents'],
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetNftMarketListingResponseListingsToJSON(value?: GetNftMarketListingResponseListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'cosmeticId': value.cosmeticId,
    'cosmeticName': value.cosmeticName,
    'previewImageUrl': value.previewImageUrl,
    'priceCents': value.priceCents,
    'sellerUserId': value.sellerUserId,
    'createdAt': (value.createdAt.toISOString()),
  };
}

