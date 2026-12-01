import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketProOrderResponse,
  CreateVaultMarketProOrderResponseFromJSON,
  CreateVaultMarketProOrderResponseFromJSONTyped,
  CreateVaultMarketProOrderResponseToJSON,
} from './CreateVaultMarketProOrderResponse.ts';

export interface CreateVaultMarketJointTradeCancelResponse {
  tradeId: string;
  order: CreateVaultMarketProOrderResponse;
}

export function CreateVaultMarketJointTradeCancelResponseFromJSON(json: any): CreateVaultMarketJointTradeCancelResponse {
  return CreateVaultMarketJointTradeCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointTradeCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointTradeCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tradeId': json['tradeId'],
    'order': CreateVaultMarketProOrderResponseFromJSON(json['order']),
  };
}

export function CreateVaultMarketJointTradeCancelResponseToJSON(value?: CreateVaultMarketJointTradeCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tradeId': value.tradeId,
    'order': CreateVaultMarketProOrderResponseToJSON(value.order),
  };
}

