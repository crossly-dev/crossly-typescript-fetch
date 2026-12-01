export interface GetMeResponse {
	userId?: string;
	email?: string;
	displayName?: string | null;
	subscriptionTier?: string;
	subscriptionStatus?: string | null;
	patPrefix?: string;
	scopes?: Array<string>;
}
export function GetMeResponseFromJSON(json: any): GetMeResponse {
	return GetMeResponseFromJSONTyped(json, false);
}
export function GetMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMeResponse {
	if (json == null) return json;
	return {
		'userId': json['userId'] ?? undefined,
		'email': json['email'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'subscriptionTier': json['subscriptionTier'] ?? undefined,
		'subscriptionStatus': json['subscriptionStatus'] ?? undefined,
		'patPrefix': json['patPrefix'] ?? undefined,
		'scopes': json['scopes'] ?? undefined,
	};
}
export function GetMeResponseToJSON(value?: GetMeResponse | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'email': value.email,
		'displayName': value.displayName,
		'subscriptionTier': value.subscriptionTier,
		'subscriptionStatus': value.subscriptionStatus,
		'patPrefix': value.patPrefix,
		'scopes': value.scopes,
	};
}
