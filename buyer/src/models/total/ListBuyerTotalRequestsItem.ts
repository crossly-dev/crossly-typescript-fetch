import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerTotalRequestsItemLines,
  ListBuyerTotalRequestsItemLinesFromJSON,
  ListBuyerTotalRequestsItemLinesFromJSONTyped,
  ListBuyerTotalRequestsItemLinesToJSON,
} from './ListBuyerTotalRequestsItemLines.ts';

export interface ListBuyerTotalRequestsItem {
  id: string;
  sellerUserId: string;
  /**
   * requested | quoted | declined | expired.
   */
  status: string;
  /**
   * The cart lines the request covers.
   */
  lines: Array<ListBuyerTotalRequestsItemLines>;
  createdAt: string;
  /**
   * Your cart still holds exactly the quoted items, so checkout applies the quote.
   */
  matchesCart: boolean;
  sellerDisplayName?: string | null;
  /**
   * The seller's combined shipping for these items, in cents, once quoted.
   */
  quotedShippingCents?: number | null;
  sellerMessage?: string | null;
  expiresAt?: string | null;
}

export function ListBuyerTotalRequestsItemFromJSON(json: any): ListBuyerTotalRequestsItem {
  return ListBuyerTotalRequestsItemFromJSONTyped(json, false);
}

export function ListBuyerTotalRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTotalRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sellerUserId': json['sellerUserId'],
    'status': json['status'],
    'lines': ((json['lines'] as Array<any>).map(ListBuyerTotalRequestsItemLinesFromJSON)),
    'createdAt': json['createdAt'],
    'matchesCart': json['matchesCart'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'quotedShippingCents': !exists(json, 'quotedShippingCents') ? undefined : json['quotedShippingCents'],
    'sellerMessage': !exists(json, 'sellerMessage') ? undefined : json['sellerMessage'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function ListBuyerTotalRequestsItemToJSON(value?: ListBuyerTotalRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sellerUserId': value.sellerUserId,
    'status': value.status,
    'lines': ((value.lines as Array<any>).map(ListBuyerTotalRequestsItemLinesToJSON)),
    'createdAt': value.createdAt,
    'matchesCart': value.matchesCart,
    'sellerDisplayName': value.sellerDisplayName,
    'quotedShippingCents': value.quotedShippingCents,
    'sellerMessage': value.sellerMessage,
    'expiresAt': value.expiresAt,
  };
}

