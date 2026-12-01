import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketProOrderResponse,
  CreateVaultMarketProOrderResponseFromJSON,
  CreateVaultMarketProOrderResponseFromJSONTyped,
  CreateVaultMarketProOrderResponseToJSON,
} from './CreateVaultMarketProOrderResponse.ts';

export interface CreateVaultMarketJointTradeResponse {
  tradeId: string;
  side: CreateVaultMarketJointTradeResponseSideEnum;
  bookKey: string;
  ownerUserId: string;
  order: CreateVaultMarketProOrderResponse;
}

export enum CreateVaultMarketJointTradeResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function CreateVaultMarketJointTradeResponseFromJSON(json: any): CreateVaultMarketJointTradeResponse {
  return CreateVaultMarketJointTradeResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointTradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointTradeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tradeId': json['tradeId'],
    'side': json['side'],
    'bookKey': json['bookKey'],
    'ownerUserId': json['ownerUserId'],
    'order': CreateVaultMarketProOrderResponseFromJSON(json['order']),
  };
}

export function CreateVaultMarketJointTradeResponseToJSON(value?: CreateVaultMarketJointTradeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tradeId': value.tradeId,
    'side': value.side,
    'bookKey': value.bookKey,
    'ownerUserId': value.ownerUserId,
    'order': CreateVaultMarketProOrderResponseToJSON(value.order),
  };
}

