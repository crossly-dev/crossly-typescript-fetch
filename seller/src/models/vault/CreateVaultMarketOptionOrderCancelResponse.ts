import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionOrderCancelResponse {
  id: string;
  contractId: string;
  venue: CreateVaultMarketOptionOrderCancelResponseVenueEnum;
  side: CreateVaultMarketOptionOrderCancelResponseSideEnum;
  priceCents: number;
  qtyMilli: number;
  filledMilli: number;
  tif: CreateVaultMarketOptionOrderCancelResponseTifEnum;
  postOnly: boolean;
  expiresAt?: string | null;
  status: CreateVaultMarketOptionOrderCancelResponseStatusEnum;
  cancelReason?: string | null;
  quoteMode: CreateVaultMarketOptionOrderCancelResponseQuoteModeEnum;
  iv?: number | null;
  source: string;
  forced: boolean;
  clientOrderId?: string | null;
  partnerOrderRef?: string | null;
  holderAccountId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateVaultMarketOptionOrderCancelResponseVenueEnum {
  Self = 'self',
  Partner = 'partner'
}/**
*/
export enum CreateVaultMarketOptionOrderCancelResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionOrderCancelResponseTifEnum {
  Gtc = 'gtc',
  Gtd = 'gtd',
  Ioc = 'ioc'
}/**
*/
export enum CreateVaultMarketOptionOrderCancelResponseStatusEnum {
  Cancelled = 'cancelled',
  Rejected = 'rejected',
  Filled = 'filled',
  Working = 'working',
  PartiallyFilled = 'partially_filled',
  Routed = 'routed'
}/**
*/
export enum CreateVaultMarketOptionOrderCancelResponseQuoteModeEnum {
  Price = 'price',
  Iv = 'iv'
}

export function CreateVaultMarketOptionOrderCancelResponseFromJSON(json: any): CreateVaultMarketOptionOrderCancelResponse {
  return CreateVaultMarketOptionOrderCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionOrderCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'contractId': json['contractId'],
    'venue': json['venue'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'filledMilli': json['filledMilli'],
    'tif': json['tif'],
    'postOnly': json['postOnly'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'status': json['status'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'quoteMode': json['quoteMode'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'source': json['source'],
    'forced': json['forced'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'partnerOrderRef': !exists(json, 'partnerOrderRef') ? undefined : json['partnerOrderRef'],
    'holderAccountId': !exists(json, 'holderAccountId') ? undefined : json['holderAccountId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateVaultMarketOptionOrderCancelResponseToJSON(value?: CreateVaultMarketOptionOrderCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'contractId': value.contractId,
    'venue': value.venue,
    'side': value.side,
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'filledMilli': value.filledMilli,
    'tif': value.tif,
    'postOnly': value.postOnly,
    'expiresAt': value.expiresAt,
    'status': value.status,
    'cancelReason': value.cancelReason,
    'quoteMode': value.quoteMode,
    'iv': value.iv,
    'source': value.source,
    'forced': value.forced,
    'clientOrderId': value.clientOrderId,
    'partnerOrderRef': value.partnerOrderRef,
    'holderAccountId': value.holderAccountId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

