import { GetBuyerVaultMarketShareSeryResponseMyOrders, GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSON, GetBuyerVaultMarketShareSeryResponseMyOrdersToJSON } from './GetBuyerVaultMarketShareSeryResponseMyOrders.ts';
import { GetBuyerVaultMarketShareSeryResponseMySubscriptions, GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSON, GetBuyerVaultMarketShareSeryResponseMySubscriptionsToJSON } from './GetBuyerVaultMarketShareSeryResponseMySubscriptions.ts';
export interface GetBuyerVaultMarketShareSeryResponseMy {
	orders: Array<GetBuyerVaultMarketShareSeryResponseMyOrders>;
	subscriptions: Array<GetBuyerVaultMarketShareSeryResponseMySubscriptions>;
}
export function GetBuyerVaultMarketShareSeryResponseMyFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMy {
	return GetBuyerVaultMarketShareSeryResponseMyFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseMyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMy {
	if (json == null) return json;
	return {
		'orders': ((json['orders'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMyOrdersFromJSON)),
		'subscriptions': ((json['subscriptions'] as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMySubscriptionsFromJSON)),
	};
}
export function GetBuyerVaultMarketShareSeryResponseMyToJSON(value?: GetBuyerVaultMarketShareSeryResponseMy | null): any {
	if (value == null) return value;
	return {
		'orders': ((value.orders as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMyOrdersToJSON)),
		'subscriptions': ((value.subscriptions as Array<any>).map(GetBuyerVaultMarketShareSeryResponseMySubscriptionsToJSON)),
	};
}
