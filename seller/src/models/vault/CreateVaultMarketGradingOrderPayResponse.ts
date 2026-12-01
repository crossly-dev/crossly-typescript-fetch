export interface CreateVaultMarketGradingOrderPayResponse {
	status: string;
	clientSecret?: string;
	paymentIntentId?: string;
}
export function CreateVaultMarketGradingOrderPayResponseFromJSON(json: any): CreateVaultMarketGradingOrderPayResponse {
	return CreateVaultMarketGradingOrderPayResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'paymentIntentId': json['paymentIntentId'] ?? undefined,
	};
}
export function CreateVaultMarketGradingOrderPayResponseToJSON(value?: CreateVaultMarketGradingOrderPayResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'clientSecret': value.clientSecret,
		'paymentIntentId': value.paymentIntentId,
	};
}
