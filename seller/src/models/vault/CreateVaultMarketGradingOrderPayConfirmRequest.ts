export interface CreateVaultMarketGradingOrderPayConfirmRequest {
	paymentIntentId: string;
}
export function CreateVaultMarketGradingOrderPayConfirmRequestFromJSON(json: any): CreateVaultMarketGradingOrderPayConfirmRequest {
	return CreateVaultMarketGradingOrderPayConfirmRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderPayConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayConfirmRequest {
	if (json == null) return json;
	return {
		'paymentIntentId': json['paymentIntentId'],
	};
}
export function CreateVaultMarketGradingOrderPayConfirmRequestToJSON(value?: CreateVaultMarketGradingOrderPayConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'paymentIntentId': value.paymentIntentId,
	};
}
