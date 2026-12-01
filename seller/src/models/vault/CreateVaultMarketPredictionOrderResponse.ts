import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionOrderResponseFills,
  CreateVaultMarketPredictionOrderResponseFillsFromJSON,
  CreateVaultMarketPredictionOrderResponseFillsFromJSONTyped,
  CreateVaultMarketPredictionOrderResponseFillsToJSON,
} from './CreateVaultMarketPredictionOrderResponseFills.ts';

export interface CreateVaultMarketPredictionOrderResponse {
  id: string;
  marketId: string;
  venue: CreateVaultMarketPredictionOrderResponseVenueEnum;
  action: string;
  side: CreateVaultMarketPredictionOrderResponseSideEnum;
  priceCents: number;
  bookPriceCents: number;
  reduceOnly: boolean;
  type: string;
  tif: string;
  postOnly: boolean;
  quantity: number;
  filled: number;
  status: string;
  expiresAt?: string | null;
  clientOrderId?: string | null;
  lockedCents: number;
  feeCents: number;
  costCents: number;
  cancelReason?: string | null;
  source: string;
  createdAt: string;
  doneAt?: string | null;
  playMoney: boolean;
  fills: Array<CreateVaultMarketPredictionOrderResponseFills>;
}

export enum CreateVaultMarketPredictionOrderResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum CreateVaultMarketPredictionOrderResponseSideEnum {
  No = 'no',
  Yes = 'yes'
}

export function CreateVaultMarketPredictionOrderResponseFromJSON(json: any): CreateVaultMarketPredictionOrderResponse {
  return CreateVaultMarketPredictionOrderResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': json['marketId'],
    'venue': json['venue'],
    'action': json['action'],
    'side': json['side'],
    'priceCents': json['priceCents'],
    'bookPriceCents': json['bookPriceCents'],
    'reduceOnly': json['reduceOnly'],
    'type': json['type'],
    'tif': json['tif'],
    'postOnly': json['postOnly'],
    'quantity': json['quantity'],
    'filled': json['filled'],
    'status': json['status'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'lockedCents': json['lockedCents'],
    'feeCents': json['feeCents'],
    'costCents': json['costCents'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'source': json['source'],
    'createdAt': json['createdAt'],
    'doneAt': !exists(json, 'doneAt') ? undefined : json['doneAt'],
    'playMoney': json['playMoney'],
    'fills': ((json['fills'] as Array<any>).map(CreateVaultMarketPredictionOrderResponseFillsFromJSON)),
  };
}

export function CreateVaultMarketPredictionOrderResponseToJSON(value?: CreateVaultMarketPredictionOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'marketId': value.marketId,
    'venue': value.venue,
    'action': value.action,
    'side': value.side,
    'priceCents': value.priceCents,
    'bookPriceCents': value.bookPriceCents,
    'reduceOnly': value.reduceOnly,
    'type': value.type,
    'tif': value.tif,
    'postOnly': value.postOnly,
    'quantity': value.quantity,
    'filled': value.filled,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'clientOrderId': value.clientOrderId,
    'lockedCents': value.lockedCents,
    'feeCents': value.feeCents,
    'costCents': value.costCents,
    'cancelReason': value.cancelReason,
    'source': value.source,
    'createdAt': value.createdAt,
    'doneAt': value.doneAt,
    'playMoney': value.playMoney,
    'fills': ((value.fills as Array<any>).map(CreateVaultMarketPredictionOrderResponseFillsToJSON)),
  };
}

