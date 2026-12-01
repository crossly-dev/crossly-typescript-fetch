export interface CreateVaultMarketShareSeryBuyoutRequest {
	offerCents: number;
	requestId?: any | null;
}
export function CreateVaultMarketShareSeryBuyoutRequestFromJSON(json: any): CreateVaultMarketShareSeryBuyoutRequest {
	return CreateVaultMarketShareSeryBuyoutRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryBuyoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryBuyoutRequest {
	if (json == null) return json;
	return {
		'offerCents': json['offerCents'],
		'requestId': json['requestId'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryBuyoutRequestToJSON(value?: CreateVaultMarketShareSeryBuyoutRequest | null): any {
	if (value == null) return value;
	return {
		'offerCents': value.offerCents,
		'requestId': value.requestId,
	};
}
