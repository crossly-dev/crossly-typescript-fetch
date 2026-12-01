import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleQuoteResponseDataItems,
  BuyerWholesaleQuoteResponseDataItemsFromJSON,
  BuyerWholesaleQuoteResponseDataItemsFromJSONTyped,
  BuyerWholesaleQuoteResponseDataItemsToJSON,
} from './BuyerWholesaleQuoteResponseDataItems.ts';

export interface BuyerWholesaleQuoteResponseData {
  id: string;
  status: BuyerWholesaleQuoteResponseDataStatusEnum;
  buyerUserId: string;
  buyerName?: string | null;
  sellerUserId: string;
  sellerName?: string | null;
  storefrontId?: string | null;
  catalogId?: string | null;
  buyerNote?: string | null;
  sellerNote?: string | null;
  declineReason?: string | null;
  poReference?: string | null;
  answeredAt?: string | null;
  expiresAt?: string | null;
  acceptedAt?: string | null;
  createdAt: string;
  /**
   * Sum of quoted price × quantity over quoted items; null before an answer.
   */
  quotedTotalCents?: number | null;
  items: Array<BuyerWholesaleQuoteResponseDataItems>;
}

export enum BuyerWholesaleQuoteResponseDataStatusEnum {
  Expired = 'expired',
  Accepted = 'accepted',
  Declined = 'declined',
  Requested = 'requested',
  Withdrawn = 'withdrawn',
  Answered = 'answered'
}

export function BuyerWholesaleQuoteResponseDataFromJSON(json: any): BuyerWholesaleQuoteResponseData {
  return BuyerWholesaleQuoteResponseDataFromJSONTyped(json, false);
}

export function BuyerWholesaleQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'buyerUserId': json['buyerUserId'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'catalogId': !exists(json, 'catalogId') ? undefined : json['catalogId'],
    'buyerNote': !exists(json, 'buyerNote') ? undefined : json['buyerNote'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'declineReason': !exists(json, 'declineReason') ? undefined : json['declineReason'],
    'poReference': !exists(json, 'poReference') ? undefined : json['poReference'],
    'answeredAt': !exists(json, 'answeredAt') ? undefined : json['answeredAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
    'createdAt': json['createdAt'],
    'quotedTotalCents': !exists(json, 'quotedTotalCents') ? undefined : json['quotedTotalCents'],
    'items': ((json['items'] as Array<any>).map(BuyerWholesaleQuoteResponseDataItemsFromJSON)),
  };
}

export function BuyerWholesaleQuoteResponseDataToJSON(value?: BuyerWholesaleQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'buyerUserId': value.buyerUserId,
    'buyerName': value.buyerName,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'storefrontId': value.storefrontId,
    'catalogId': value.catalogId,
    'buyerNote': value.buyerNote,
    'sellerNote': value.sellerNote,
    'declineReason': value.declineReason,
    'poReference': value.poReference,
    'answeredAt': value.answeredAt,
    'expiresAt': value.expiresAt,
    'acceptedAt': value.acceptedAt,
    'createdAt': value.createdAt,
    'quotedTotalCents': value.quotedTotalCents,
    'items': ((value.items as Array<any>).map(BuyerWholesaleQuoteResponseDataItemsToJSON)),
  };
}

