export interface GetBuyerBreakResponseDataSeller {
	username?: string | null;
	displayName?: string | null;
}
export function GetBuyerBreakResponseDataSellerFromJSON(json: any): GetBuyerBreakResponseDataSeller {
	return GetBuyerBreakResponseDataSellerFromJSONTyped(json, false);
}
export function GetBuyerBreakResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseDataSeller {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
	};
}
export function GetBuyerBreakResponseDataSellerToJSON(value?: GetBuyerBreakResponseDataSeller | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'displayName': value.displayName,
	};
}
