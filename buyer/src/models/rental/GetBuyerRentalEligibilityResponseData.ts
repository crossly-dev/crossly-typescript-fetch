export interface GetBuyerRentalEligibilityResponseData {
	identityVerified: boolean;
	verifiedName?: string | null;
	ok: boolean;
	reason?: string | null;
}
export function GetBuyerRentalEligibilityResponseDataFromJSON(json: any): GetBuyerRentalEligibilityResponseData {
	return GetBuyerRentalEligibilityResponseDataFromJSONTyped(json, false);
}
export function GetBuyerRentalEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalEligibilityResponseData {
	if (json == null) return json;
	return {
		'identityVerified': json['identityVerified'],
		'verifiedName': json['verifiedName'] ?? undefined,
		'ok': json['ok'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetBuyerRentalEligibilityResponseDataToJSON(value?: GetBuyerRentalEligibilityResponseData | null): any {
	if (value == null) return value;
	return {
		'identityVerified': value.identityVerified,
		'verifiedName': value.verifiedName,
		'ok': value.ok,
		'reason': value.reason,
	};
}
