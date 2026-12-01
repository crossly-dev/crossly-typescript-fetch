import { GetVaultMarketGradingOrderResponseOrder, GetVaultMarketGradingOrderResponseOrderFromJSON, GetVaultMarketGradingOrderResponseOrderToJSON } from './GetVaultMarketGradingOrderResponseOrder.ts';
export interface GetVaultMarketGradingOrderResponse {
	order: GetVaultMarketGradingOrderResponseOrder;
}
export function GetVaultMarketGradingOrderResponseFromJSON(json: any): GetVaultMarketGradingOrderResponse {
	return GetVaultMarketGradingOrderResponseFromJSONTyped(json, false);
}
export function GetVaultMarketGradingOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponse {
	if (json == null) return json;
	return {
		'order': GetVaultMarketGradingOrderResponseOrderFromJSON(json['order']),
	};
}
export function GetVaultMarketGradingOrderResponseToJSON(value?: GetVaultMarketGradingOrderResponse | null): any {
	if (value == null) return value;
	return {
		'order': GetVaultMarketGradingOrderResponseOrderToJSON(value.order),
	};
}
