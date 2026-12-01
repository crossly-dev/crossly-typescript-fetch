export interface GetBuyerCheckoutUsdcResponseData {
	available: boolean;
	reason?: string | null;
	maxCents: number;
	networks: Array<string>;
}
export function GetBuyerCheckoutUsdcResponseDataFromJSON(json: any): GetBuyerCheckoutUsdcResponseData {
	return GetBuyerCheckoutUsdcResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCheckoutUsdcResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCheckoutUsdcResponseData {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'maxCents': json['maxCents'],
		'networks': json['networks'],
	};
}
export function GetBuyerCheckoutUsdcResponseDataToJSON(value?: GetBuyerCheckoutUsdcResponseData | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'maxCents': value.maxCents,
		'networks': value.networks,
	};
}
