import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTcaByOrderIdResponseArrival,
  GetVaultMarketTcaByOrderIdResponseArrivalFromJSON,
  GetVaultMarketTcaByOrderIdResponseArrivalFromJSONTyped,
  GetVaultMarketTcaByOrderIdResponseArrivalToJSON,
} from './GetVaultMarketTcaByOrderIdResponseArrival.ts';
import {
  GetVaultMarketTcaByOrderIdResponseImplementationShortfall,
  GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSON,
  GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSONTyped,
  GetVaultMarketTcaByOrderIdResponseImplementationShortfallToJSON,
} from './GetVaultMarketTcaByOrderIdResponseImplementationShortfall.ts';
import {
  GetVaultMarketTcaByOrderIdResponseSlippage,
  GetVaultMarketTcaByOrderIdResponseSlippageFromJSON,
  GetVaultMarketTcaByOrderIdResponseSlippageFromJSONTyped,
  GetVaultMarketTcaByOrderIdResponseSlippageToJSON,
} from './GetVaultMarketTcaByOrderIdResponseSlippage.ts';

export interface GetVaultMarketTcaResponseItems {
  title: string;
  orderId: string;
  bookKey: string;
  side: GetVaultMarketTcaResponseItemsSideEnum;
  type: string;
  tif: string;
  source: string;
  status: string;
  quantity: number;
  filledQuantity: number;
  fillRate: number;
  createdAt: string;
  arrival: GetVaultMarketTcaByOrderIdResponseArrival;
  avgFillCents?: number | null;
  implementationShortfall: GetVaultMarketTcaByOrderIdResponseImplementationShortfall;
  slippage: GetVaultMarketTcaByOrderIdResponseSlippage;
  effectiveSpreadBps?: number | null;
  quotedSpreadBps?: number | null;
  timeToFirstFillMs?: number | null;
  timeToLastFillMs?: number | null;
  notionalAtArrivalCents: number;
  note: string;
}

export enum GetVaultMarketTcaResponseItemsSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketTcaResponseItemsFromJSON(json: any): GetVaultMarketTcaResponseItems {
  return GetVaultMarketTcaResponseItemsFromJSONTyped(json, false);
}

export function GetVaultMarketTcaResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'orderId': json['orderId'],
    'bookKey': json['bookKey'],
    'side': json['side'],
    'type': json['type'],
    'tif': json['tif'],
    'source': json['source'],
    'status': json['status'],
    'quantity': json['quantity'],
    'filledQuantity': json['filledQuantity'],
    'fillRate': json['fillRate'],
    'createdAt': json['createdAt'],
    'arrival': GetVaultMarketTcaByOrderIdResponseArrivalFromJSON(json['arrival']),
    'avgFillCents': !exists(json, 'avgFillCents') ? undefined : json['avgFillCents'],
    'implementationShortfall': GetVaultMarketTcaByOrderIdResponseImplementationShortfallFromJSON(json['implementationShortfall']),
    'slippage': GetVaultMarketTcaByOrderIdResponseSlippageFromJSON(json['slippage']),
    'effectiveSpreadBps': !exists(json, 'effectiveSpreadBps') ? undefined : json['effectiveSpreadBps'],
    'quotedSpreadBps': !exists(json, 'quotedSpreadBps') ? undefined : json['quotedSpreadBps'],
    'timeToFirstFillMs': !exists(json, 'timeToFirstFillMs') ? undefined : json['timeToFirstFillMs'],
    'timeToLastFillMs': !exists(json, 'timeToLastFillMs') ? undefined : json['timeToLastFillMs'],
    'notionalAtArrivalCents': json['notionalAtArrivalCents'],
    'note': json['note'],
  };
}

export function GetVaultMarketTcaResponseItemsToJSON(value?: GetVaultMarketTcaResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'orderId': value.orderId,
    'bookKey': value.bookKey,
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'source': value.source,
    'status': value.status,
    'quantity': value.quantity,
    'filledQuantity': value.filledQuantity,
    'fillRate': value.fillRate,
    'createdAt': value.createdAt,
    'arrival': GetVaultMarketTcaByOrderIdResponseArrivalToJSON(value.arrival),
    'avgFillCents': value.avgFillCents,
    'implementationShortfall': GetVaultMarketTcaByOrderIdResponseImplementationShortfallToJSON(value.implementationShortfall),
    'slippage': GetVaultMarketTcaByOrderIdResponseSlippageToJSON(value.slippage),
    'effectiveSpreadBps': value.effectiveSpreadBps,
    'quotedSpreadBps': value.quotedSpreadBps,
    'timeToFirstFillMs': value.timeToFirstFillMs,
    'timeToLastFillMs': value.timeToLastFillMs,
    'notionalAtArrivalCents': value.notionalAtArrivalCents,
    'note': value.note,
  };
}

