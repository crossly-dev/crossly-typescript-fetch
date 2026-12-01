import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketMetalSpotHistoryResponseDataPoints,
  GetMarketMetalSpotHistoryResponseDataPointsFromJSON,
  GetMarketMetalSpotHistoryResponseDataPointsFromJSONTyped,
  GetMarketMetalSpotHistoryResponseDataPointsToJSON,
} from '../market/GetMarketMetalSpotHistoryResponseDataPoints.ts';
import {
  GetVaultMarketAuctionLotResponseEvent,
  GetVaultMarketAuctionLotResponseEventFromJSON,
  GetVaultMarketAuctionLotResponseEventFromJSONTyped,
  GetVaultMarketAuctionLotResponseEventToJSON,
} from './GetVaultMarketAuctionLotResponseEvent.ts';
import {
  GetVaultMarketAuctionLotResponseMe,
  GetVaultMarketAuctionLotResponseMeFromJSON,
  GetVaultMarketAuctionLotResponseMeFromJSONTyped,
  GetVaultMarketAuctionLotResponseMeToJSON,
} from './GetVaultMarketAuctionLotResponseMe.ts';

export interface GetVaultMarketAuctionLotResponse {
  id: string;
  lotNumber: number;
  status: string;
  outcome?: string | null;
  event?: GetVaultMarketAuctionLotResponseEvent | null;
  vaultItemId: string;
  title?: string | null;
  imageUrl?: string | null;
  bookKey: string;
  markCents?: number | null;
  startCents: number;
  hasReserve: boolean;
  reserveMet: boolean;
  priceCents?: number | null;
  bidCount: number;
  bidders: number;
  minNextBidCents: number;
  endsAt: string;
  featuredStreamId?: string | null;
  history: Array<GetMarketMetalSpotHistoryResponseDataPoints>;
  me?: GetVaultMarketAuctionLotResponseMe | null;
}

export function GetVaultMarketAuctionLotResponseFromJSON(json: any): GetVaultMarketAuctionLotResponse {
  return GetVaultMarketAuctionLotResponseFromJSONTyped(json, false);
}

export function GetVaultMarketAuctionLotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'lotNumber': json['lotNumber'],
    'status': json['status'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'event': !exists(json, 'event') ? undefined : GetVaultMarketAuctionLotResponseEventFromJSON(json['event']),
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'startCents': json['startCents'],
    'hasReserve': json['hasReserve'],
    'reserveMet': json['reserveMet'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'bidCount': json['bidCount'],
    'bidders': json['bidders'],
    'minNextBidCents': json['minNextBidCents'],
    'endsAt': json['endsAt'],
    'featuredStreamId': !exists(json, 'featuredStreamId') ? undefined : json['featuredStreamId'],
    'history': ((json['history'] as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsFromJSON)),
    'me': !exists(json, 'me') ? undefined : GetVaultMarketAuctionLotResponseMeFromJSON(json['me']),
  };
}

export function GetVaultMarketAuctionLotResponseToJSON(value?: GetVaultMarketAuctionLotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'lotNumber': value.lotNumber,
    'status': value.status,
    'outcome': value.outcome,
    'event': GetVaultMarketAuctionLotResponseEventToJSON(value.event),
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'startCents': value.startCents,
    'hasReserve': value.hasReserve,
    'reserveMet': value.reserveMet,
    'priceCents': value.priceCents,
    'bidCount': value.bidCount,
    'bidders': value.bidders,
    'minNextBidCents': value.minNextBidCents,
    'endsAt': value.endsAt,
    'featuredStreamId': value.featuredStreamId,
    'history': ((value.history as Array<any>).map(GetMarketMetalSpotHistoryResponseDataPointsToJSON)),
    'me': GetVaultMarketAuctionLotResponseMeToJSON(value.me),
  };
}

