export interface CreateVaultMarketGradingOrderResponse {
	id: string;
	number: string;
}
export function CreateVaultMarketGradingOrderResponseFromJSON(json: any): CreateVaultMarketGradingOrderResponse {
	return CreateVaultMarketGradingOrderResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'number': json['number'],
	};
}
export function CreateVaultMarketGradingOrderResponseToJSON(value?: CreateVaultMarketGradingOrderResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'number': value.number,
	};
}
