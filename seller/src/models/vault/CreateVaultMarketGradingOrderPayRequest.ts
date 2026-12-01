export interface CreateVaultMarketGradingOrderPayRequest {
	savedCard?: boolean;
}
export function CreateVaultMarketGradingOrderPayRequestFromJSON(json: any): CreateVaultMarketGradingOrderPayRequest {
	return CreateVaultMarketGradingOrderPayRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayRequest {
	if (json == null) return json;
	return {
		'savedCard': json['savedCard'] ?? undefined,
	};
}
export function CreateVaultMarketGradingOrderPayRequestToJSON(value?: CreateVaultMarketGradingOrderPayRequest | null): any {
	if (value == null) return value;
	return {
		'savedCard': value.savedCard,
	};
}
