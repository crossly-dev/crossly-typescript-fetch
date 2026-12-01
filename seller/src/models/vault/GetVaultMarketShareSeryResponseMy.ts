import { GetVaultMarketShareSeryResponseMySubscriptions, GetVaultMarketShareSeryResponseMySubscriptionsFromJSON, GetVaultMarketShareSeryResponseMySubscriptionsToJSON } from './GetVaultMarketShareSeryResponseMySubscriptions.ts';
import { ListVaultMarketShareOrdersItem, ListVaultMarketShareOrdersItemFromJSON, ListVaultMarketShareOrdersItemToJSON } from './ListVaultMarketShareOrdersItem.ts';
export interface GetVaultMarketShareSeryResponseMy {
	orders: Array<ListVaultMarketShareOrdersItem>;
	subscriptions: Array<GetVaultMarketShareSeryResponseMySubscriptions>;
}
export function GetVaultMarketShareSeryResponseMyFromJSON(json: any): GetVaultMarketShareSeryResponseMy {
	return GetVaultMarketShareSeryResponseMyFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseMyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMy {
	if (json == null) return json;
	return {
		'orders': ((json['orders'] as Array<any>).map(ListVaultMarketShareOrdersItemFromJSON)),
		'subscriptions': ((json['subscriptions'] as Array<any>).map(GetVaultMarketShareSeryResponseMySubscriptionsFromJSON)),
	};
}
export function GetVaultMarketShareSeryResponseMyToJSON(value?: GetVaultMarketShareSeryResponseMy | null): any {
	if (value == null) return value;
	return {
		'orders': ((value.orders as Array<any>).map(ListVaultMarketShareOrdersItemToJSON)),
		'subscriptions': ((value.subscriptions as Array<any>).map(GetVaultMarketShareSeryResponseMySubscriptionsToJSON)),
	};
}
