export interface CreateVaultMarketMmMassCancelResponse {
	orders: number;
	legs: number;
}
export function CreateVaultMarketMmMassCancelResponseFromJSON(json: any): CreateVaultMarketMmMassCancelResponse {
	return CreateVaultMarketMmMassCancelResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketMmMassCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmMassCancelResponse {
	if (json == null) return json;
	return {
		'orders': json['orders'],
		'legs': json['legs'],
	};
}
export function CreateVaultMarketMmMassCancelResponseToJSON(value?: CreateVaultMarketMmMassCancelResponse | null): any {
	if (value == null) return value;
	return {
		'orders': value.orders,
		'legs': value.legs,
	};
}
