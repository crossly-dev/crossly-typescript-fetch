import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketAgentDraftsItemOrderBody,
  ListVaultMarketAgentDraftsItemOrderBodyFromJSON,
  ListVaultMarketAgentDraftsItemOrderBodyFromJSONTyped,
  ListVaultMarketAgentDraftsItemOrderBodyToJSON,
} from './ListVaultMarketAgentDraftsItemOrderBody.ts';

export interface CreateVaultMarketAgentDraftCancelResponseDraft {
  id: string;
  bookKey: string;
  title: string;
  side: CreateVaultMarketAgentDraftCancelResponseDraftSideEnum;
  quantity: number;
  limitCents: number;
  notionalCents: number;
  funding: CreateVaultMarketAgentDraftCancelResponseDraftFundingEnum;
  cardLabel?: string | null;
  markCents?: number | null;
  bestBidCents?: number | null;
  bestAskCents?: number | null;
  /**
   * Fills at once at up to the limit (a buy at or over the lowest ask, a sell at or under the best bid).
   */
  marketable: boolean;
  status: CreateVaultMarketAgentDraftCancelResponseDraftStatusEnum;
  orderId?: string | null;
  rejectReason?: string | null;
  expiresAt: string;
  notes: Array<string>;
  marketHref: string;
  orderBody: ListVaultMarketAgentDraftsItemOrderBody;
  completeWith: string;
}

export enum CreateVaultMarketAgentDraftCancelResponseDraftSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketAgentDraftCancelResponseDraftFundingEnum {
  Vault = 'vault',
  Card = 'card',
  Custodian = 'custodian'
}/**
*/
export enum CreateVaultMarketAgentDraftCancelResponseDraftStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Drafted = 'drafted',
  Rejected = 'rejected',
  Placing = 'placing',
  Placed = 'placed'
}

export function CreateVaultMarketAgentDraftCancelResponseDraftFromJSON(json: any): CreateVaultMarketAgentDraftCancelResponseDraft {
  return CreateVaultMarketAgentDraftCancelResponseDraftFromJSONTyped(json, false);
}

export function CreateVaultMarketAgentDraftCancelResponseDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAgentDraftCancelResponseDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'title': json['title'],
    'side': json['side'],
    'quantity': json['quantity'],
    'limitCents': json['limitCents'],
    'notionalCents': json['notionalCents'],
    'funding': json['funding'],
    'cardLabel': !exists(json, 'cardLabel') ? undefined : json['cardLabel'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
    'marketable': json['marketable'],
    'status': json['status'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'rejectReason': !exists(json, 'rejectReason') ? undefined : json['rejectReason'],
    'expiresAt': json['expiresAt'],
    'notes': json['notes'],
    'marketHref': json['marketHref'],
    'orderBody': ListVaultMarketAgentDraftsItemOrderBodyFromJSON(json['orderBody']),
    'completeWith': json['completeWith'],
  };
}

export function CreateVaultMarketAgentDraftCancelResponseDraftToJSON(value?: CreateVaultMarketAgentDraftCancelResponseDraft | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'title': value.title,
    'side': value.side,
    'quantity': value.quantity,
    'limitCents': value.limitCents,
    'notionalCents': value.notionalCents,
    'funding': value.funding,
    'cardLabel': value.cardLabel,
    'markCents': value.markCents,
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'marketable': value.marketable,
    'status': value.status,
    'orderId': value.orderId,
    'rejectReason': value.rejectReason,
    'expiresAt': value.expiresAt,
    'notes': value.notes,
    'marketHref': value.marketHref,
    'orderBody': ListVaultMarketAgentDraftsItemOrderBodyToJSON(value.orderBody),
    'completeWith': value.completeWith,
  };
}

