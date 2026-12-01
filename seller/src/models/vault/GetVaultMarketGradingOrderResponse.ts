import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketGradingOrderResponseOrder,
  GetVaultMarketGradingOrderResponseOrderFromJSON,
  GetVaultMarketGradingOrderResponseOrderFromJSONTyped,
  GetVaultMarketGradingOrderResponseOrderToJSON,
} from './GetVaultMarketGradingOrderResponseOrder.ts';

export interface GetVaultMarketGradingOrderResponse {
  order: GetVaultMarketGradingOrderResponseOrder;
}

export function GetVaultMarketGradingOrderResponseFromJSON(json: any): GetVaultMarketGradingOrderResponse {
  return GetVaultMarketGradingOrderResponseFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': GetVaultMarketGradingOrderResponseOrderFromJSON(json['order']),
  };
}

export function GetVaultMarketGradingOrderResponseToJSON(value?: GetVaultMarketGradingOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': GetVaultMarketGradingOrderResponseOrderToJSON(value.order),
  };
}

