import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryResponseMyOrders,
  GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSON,
  GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseMyOrdersToJSON,
} from './GetBuyerVaultMarketShareSeryResponseMyOrders.ts';
import {
  GetBuyerVaultMarketShareSeryResponseMySubscriptions,
  GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSON,
  GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseMySubscriptionsToJSON,
} from './GetBuyerVaultMarketShareSeryResponseMySubscriptions.ts';

export interface GetBuyerVaultMarketShareSeryResponseMy {
  orders: Array<GetBuyerVaultMarketShareSeryResponseMyOrders>;
  subscriptions: Array<GetBuyerVaultMarketShareSeryResponseMySubscriptions>;
}

export function GetBuyerVaultMarketShareSeryResponseMyFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMy {
  return GetBuyerVaultMarketShareSeryResponseMyFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseMyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orders': ((json['orders'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSON)),
    'subscriptions': ((json['subscriptions'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSON)),
  };
}

export function GetBuyerVaultMarketShareSeryResponseMyToJSON(value?: GetBuyerVaultMarketShareSeryResponseMy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orders': ((value.orders as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMyOrdersToJSON)),
    'subscriptions': ((value.subscriptions as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMySubscriptionsToJSON)),
  };
}

