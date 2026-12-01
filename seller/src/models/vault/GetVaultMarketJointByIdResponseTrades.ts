import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointByIdResponseTrades {
  initiatorName: string;
  ownerName: string;
  id: string;
  side: GetVaultMarketJointByIdResponseTradesSideEnum;
  bookKey: string;
  quantity: number;
  limitCents: number;
  status: string;
  refuseReason?: string | null;
  orderId?: string | null;
  orderStatus?: string | null;
  filledQuantity: number;
  avgFillCents?: number | null;
  initiatorUserId: string;
  ownerUserId: string;
  createdAt: string;
}

export enum GetVaultMarketJointByIdResponseTradesSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function GetVaultMarketJointByIdResponseTradesFromJSON(json: any): GetVaultMarketJointByIdResponseTrades {
  return GetVaultMarketJointByIdResponseTradesFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseTradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseTrades {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'initiatorName': json['initiatorName'],
    'ownerName': json['ownerName'],
    'id': json['id'],
    'side': json['side'],
    'bookKey': json['bookKey'],
    'quantity': json['quantity'],
    'limitCents': json['limitCents'],
    'status': json['status'],
    'refuseReason': !exists(json, 'refuseReason') ? undefined : json['refuseReason'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'orderStatus': !exists(json, 'orderStatus') ? undefined : json['orderStatus'],
    'filledQuantity': json['filledQuantity'],
    'avgFillCents': !exists(json, 'avgFillCents') ? undefined : json['avgFillCents'],
    'initiatorUserId': json['initiatorUserId'],
    'ownerUserId': json['ownerUserId'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketJointByIdResponseTradesToJSON(value?: GetVaultMarketJointByIdResponseTrades | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'initiatorName': value.initiatorName,
    'ownerName': value.ownerName,
    'id': value.id,
    'side': value.side,
    'bookKey': value.bookKey,
    'quantity': value.quantity,
    'limitCents': value.limitCents,
    'status': value.status,
    'refuseReason': value.refuseReason,
    'orderId': value.orderId,
    'orderStatus': value.orderStatus,
    'filledQuantity': value.filledQuantity,
    'avgFillCents': value.avgFillCents,
    'initiatorUserId': value.initiatorUserId,
    'ownerUserId': value.ownerUserId,
    'createdAt': value.createdAt,
  };
}

