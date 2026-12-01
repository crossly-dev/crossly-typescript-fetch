import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPaperResponseWorkingOrders {
  name?: string | null;
  id: string;
  bookKey: string;
  side: GetVaultMarketPaperResponseWorkingOrdersSideEnum;
  type: GetVaultMarketPaperResponseWorkingOrdersTypeEnum;
  tif: GetVaultMarketPaperResponseWorkingOrdersTifEnum;
  limitCents?: number | null;
  quantity: number;
  filledQuantity: number;
  status: string;
  queueAtPlace: number;
  queueAhead: number;
  clientOrderId?: string | null;
  cancelReason?: string | null;
  expiresAt?: string | null;
  createdAt: string;
  doneAt?: string | null;
  playMoney: boolean;
}

export enum GetVaultMarketPaperResponseWorkingOrdersSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum GetVaultMarketPaperResponseWorkingOrdersTypeEnum {
  Limit = 'limit',
  Market = 'market'
}/**
*/
export enum GetVaultMarketPaperResponseWorkingOrdersTifEnum {
  Gtc = 'gtc',
  Ioc = 'ioc'
}

export function GetVaultMarketPaperResponseWorkingOrdersFromJSON(json: any): GetVaultMarketPaperResponseWorkingOrders {
  return GetVaultMarketPaperResponseWorkingOrdersFromJSONTyped(json, false);
}

export function GetVaultMarketPaperResponseWorkingOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseWorkingOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'id': json['id'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'type': json['type'],
    'tif': json['tif'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'quantity': json['quantity'],
    'filledQuantity': json['filledQuantity'],
    'status': json['status'],
    'queueAtPlace': json['queueAtPlace'],
    'queueAhead': json['queueAhead'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'cancelReason': !exists(json, 'cancelReason') ? undefined : json['cancelReason'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'createdAt': json['createdAt'],
    'doneAt': !exists(json, 'doneAt') ? undefined : json['doneAt'],
    'playMoney': json['playMoney'],
  };
}

export function GetVaultMarketPaperResponseWorkingOrdersToJSON(value?: GetVaultMarketPaperResponseWorkingOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'id': value.id,
    'bookKey': value.bookKey,
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'limitCents': value.limitCents,
    'quantity': value.quantity,
    'filledQuantity': value.filledQuantity,
    'status': value.status,
    'queueAtPlace': value.queueAtPlace,
    'queueAhead': value.queueAhead,
    'clientOrderId': value.clientOrderId,
    'cancelReason': value.cancelReason,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'doneAt': value.doneAt,
    'playMoney': value.playMoney,
  };
}

