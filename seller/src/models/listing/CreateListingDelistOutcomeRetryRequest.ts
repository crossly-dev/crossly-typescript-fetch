export interface CreateListingDelistOutcomeRetryRequest {
	platform: string;
	accountSlot?: number;
}
export function CreateListingDelistOutcomeRetryRequestFromJSON(json: any): CreateListingDelistOutcomeRetryRequest {
	return CreateListingDelistOutcomeRetryRequestFromJSONTyped(json, false);
}
export function CreateListingDelistOutcomeRetryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDelistOutcomeRetryRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'accountSlot': json['accountSlot'] ?? undefined,
	};
}
export function CreateListingDelistOutcomeRetryRequestToJSON(value?: CreateListingDelistOutcomeRetryRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'accountSlot': value.accountSlot,
	};
}
