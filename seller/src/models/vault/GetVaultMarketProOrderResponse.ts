import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketLongResponseWaitsForCall,
  CreateVaultMarketLongResponseWaitsForCallFromJSON,
  CreateVaultMarketLongResponseWaitsForCallFromJSONTyped,
  CreateVaultMarketLongResponseWaitsForCallToJSON,
} from './CreateVaultMarketLongResponseWaitsForCall.ts';
import {
  ListVaultMarketProEventsItem,
  ListVaultMarketProEventsItemFromJSON,
  ListVaultMarketProEventsItemFromJSONTyped,
  ListVaultMarketProEventsItemToJSON,
} from './ListVaultMarketProEventsItem.ts';

export interface GetVaultMarketProOrderResponse {
  waitsForCall?: CreateVaultMarketLongResponseWaitsForCall | null;
  events: Array<ListVaultMarketProEventsItem>;
  id: string;
  clientOrderId?: string | null;
  source: string;
  bookKey: string;
  side: GetVaultMarketProOrderResponseSideEnum;
  type: GetVaultMarketProOrderResponseTypeEnum;
  tif: GetVaultMarketProOrderResponseTifEnum;
  postOnly: boolean;
  quantity: number;
  filledQuantity: number;
  avgFillCents?: number | null;
  limitCents?: number | null;
  stopCents?: number | null;
  displayQuantity?: number | null;
  algo?: GetVaultMarketProOrderResponseAlgoEnum;
  algoEndsAt?: string | null;
  funding: string;
  status: string;
  rejectReason?: string | null;
  expiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
  /**
   * The firm sub-account's holder account it is booked to (null = your own account).
   */
  holderAccountId?: string | null;
}

export enum GetVaultMarketProOrderResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum GetVaultMarketProOrderResponseTypeEnum {
  Limit = 'limit',
  Market = 'market',
  Stop = 'stop',
  StopLimit = 'stop_limit'
}/**
*/
export enum GetVaultMarketProOrderResponseTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc',
  Fok = 'fok'
}/**
*/
export enum GetVaultMarketProOrderResponseAlgoEnum {
  Twap = 'twap',
  Vwap = 'vwap'
}

export function GetVaultMarketProOrderResponseFromJSON(json: any): GetVaultMarketProOrderResponse {
  return GetVaultMarketProOrderResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'waitsForCall': !exists(json, 'waitsForCall') ? undefined : CreateVaultMarketLongResponseWaitsForCallFromJSON(json['waitsForCall']),
    'events': ((json['events'] as Array<any>).map(ListVaultMarketProEventsItemFromJSON)),
    'id': json['id'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'source': json['source'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'type': json['type'],
    'tif': json['tif'],
    'postOnly': json['postOnly'],
    'quantity': json['quantity'],
    'filledQuantity': json['filledQuantity'],
    'avgFillCents': !exists(json, 'avgFillCents') ? undefined : json['avgFillCents'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'stopCents': !exists(json, 'stopCents') ? undefined : json['stopCents'],
    'displayQuantity': !exists(json, 'displayQuantity') ? undefined : json['displayQuantity'],
    'algo': !exists(json, 'algo') ? undefined : json['algo'],
    'algoEndsAt': !exists(json, 'algoEndsAt') ? undefined : json['algoEndsAt'],
    'funding': json['funding'],
    'status': json['status'],
    'rejectReason': !exists(json, 'rejectReason') ? undefined : json['rejectReason'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
  };
}

export function GetVaultMarketProOrderResponseToJSON(value?: GetVaultMarketProOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'waitsForCall': CreateVaultMarketLongResponseWaitsForCallToJSON(value.waitsForCall),
    'events': ((value.events as Array<any>).map(ListVaultMarketProEventsItemToJSON)),
    'id': value.id,
    'clientOrderId': value.clientOrderId,
    'source': value.source,
    'bookKey': value.bookKey,
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'postOnly': value.postOnly,
    'quantity': value.quantity,
    'filledQuantity': value.filledQuantity,
    'avgFillCents': value.avgFillCents,
    'limitCents': value.limitCents,
    'stopCents': value.stopCents,
    'displayQuantity': value.displayQuantity,
    'algo': value.algo,
    'algoEndsAt': value.algoEndsAt,
    'funding': value.funding,
    'status': value.status,
    'rejectReason': value.rejectReason,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'holderAccountId': value.holderAccountId,
  };
}

