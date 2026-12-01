import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerLiveStreamAuctionResponseData {
  id: string;
  slug?: string | null;
  minNextBidCents: number;
}

export function GetBuyerLiveStreamAuctionResponseDataFromJSON(json: any): GetBuyerLiveStreamAuctionResponseData {
  return GetBuyerLiveStreamAuctionResponseDataFromJSONTyped(json, false);
}

export function GetBuyerLiveStreamAuctionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLiveStreamAuctionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'minNextBidCents': json['minNextBidCents'],
  };
}

export function GetBuyerLiveStreamAuctionResponseDataToJSON(value?: GetBuyerLiveStreamAuctionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'minNextBidCents': value.minNextBidCents,
  };
}

