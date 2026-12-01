export interface GetBreakResponseDataSeller {
	username?: string | null;
	displayName?: string | null;
}
export function GetBreakResponseDataSellerFromJSON(json: any): GetBreakResponseDataSeller {
	return GetBreakResponseDataSellerFromJSONTyped(json, false);
}
export function GetBreakResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataSeller {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
	};
}
export function GetBreakResponseDataSellerToJSON(value?: GetBreakResponseDataSeller | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'displayName': value.displayName,
	};
}
