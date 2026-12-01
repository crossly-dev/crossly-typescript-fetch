import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCollectionOfferResponseDataOffer,
  GetBuyerCollectionOfferResponseDataOfferFromJSON,
  GetBuyerCollectionOfferResponseDataOfferFromJSONTyped,
  GetBuyerCollectionOfferResponseDataOfferToJSON,
} from './GetBuyerCollectionOfferResponseDataOffer.ts';
import {
  GetBuyerCollectionOfferResponseDataPending,
  GetBuyerCollectionOfferResponseDataPendingFromJSON,
  GetBuyerCollectionOfferResponseDataPendingFromJSONTyped,
  GetBuyerCollectionOfferResponseDataPendingToJSON,
} from './GetBuyerCollectionOfferResponseDataPending.ts';

export interface GetBuyerCollectionOfferResponseData {
  portfolioId: string;
  title?: string | null;
  lastSaleCents?: number | null;
  topBidCents?: number | null;
  skuId?: string | null;
  offer?: GetBuyerCollectionOfferResponseDataOffer | null;
  pending?: GetBuyerCollectionOfferResponseDataPending | null;
}

export function GetBuyerCollectionOfferResponseDataFromJSON(json: any): GetBuyerCollectionOfferResponseData {
  return GetBuyerCollectionOfferResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCollectionOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'portfolioId': json['portfolioId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'topBidCents': !exists(json, 'topBidCents') ? undefined : json['topBidCents'],
    'skuId': !exists(json, 'skuId') ? undefined : json['skuId'],
    'offer': !exists(json, 'offer') ? undefined : GetBuyerCollectionOfferResponseDataOfferFromJSON(json['offer']),
    'pending': !exists(json, 'pending') ? undefined : GetBuyerCollectionOfferResponseDataPendingFromJSON(json['pending']),
  };
}

export function GetBuyerCollectionOfferResponseDataToJSON(value?: GetBuyerCollectionOfferResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'portfolioId': value.portfolioId,
    'title': value.title,
    'lastSaleCents': value.lastSaleCents,
    'topBidCents': value.topBidCents,
    'skuId': value.skuId,
    'offer': GetBuyerCollectionOfferResponseDataOfferToJSON(value.offer),
    'pending': GetBuyerCollectionOfferResponseDataPendingToJSON(value.pending),
  };
}

