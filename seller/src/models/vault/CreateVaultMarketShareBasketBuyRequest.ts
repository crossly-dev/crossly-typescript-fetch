export interface CreateVaultMarketShareBasketBuyRequest {
	amountCents: number;
	practice?: boolean | null;
	maxPremiumBps?: number | null;
	requestId?: any | null;
}
export function CreateVaultMarketShareBasketBuyRequestFromJSON(json: any): CreateVaultMarketShareBasketBuyRequest {
	return CreateVaultMarketShareBasketBuyRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareBasketBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareBasketBuyRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'practice': json['practice'] ?? undefined,
		'maxPremiumBps': json['maxPremiumBps'] ?? undefined,
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketShareBasketBuyRequestToJSON(value?: CreateVaultMarketShareBasketBuyRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'practice': value.practice,
		'maxPremiumBps': value.maxPremiumBps,
		'requestId': value.requestId,
	};
}
