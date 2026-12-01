import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionPaperResponseWorkingOrders {
  title: string;
  id: string;
  marketId: string;
  venue: GetVaultMarketPredictionPaperResponseWorkingOrdersVenueEnum;
  action: string;
  side: GetVaultMarketPredictionPaperResponseWorkingOrdersSideEnum;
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
  fills: Array<{ [key: string]: any; }>;
}

export enum GetVaultMarketPredictionPaperResponseWorkingOrdersVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum GetVaultMarketPredictionPaperResponseWorkingOrdersSideEnum {
  No = 'no',
  Yes = 'yes'
}

export function GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSON(json: any): GetVaultMarketPredictionPaperResponseWorkingOrders {
  return GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionPaperResponseWorkingOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionPaperResponseWorkingOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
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
    'fills': json['fills'],
  };
}

export function GetVaultMarketPredictionPaperResponseWorkingOrdersToJSON(value?: GetVaultMarketPredictionPaperResponseWorkingOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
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
    'fills': value.fills,
  };
}

