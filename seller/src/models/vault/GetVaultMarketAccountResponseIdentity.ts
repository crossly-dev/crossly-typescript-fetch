export interface GetVaultMarketAccountResponseIdentity {
	verified: boolean;
	status?: string | null;
	retry: boolean;
}
export function GetVaultMarketAccountResponseIdentityFromJSON(json: any): GetVaultMarketAccountResponseIdentity {
	return GetVaultMarketAccountResponseIdentityFromJSONTyped(json, false);
}
export function GetVaultMarketAccountResponseIdentityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseIdentity {
	if (json == null) return json;
	return {
		'verified': json['verified'],
		'status': json['status'] ?? undefined,
		'retry': json['retry'],
	};
}
export function GetVaultMarketAccountResponseIdentityToJSON(value?: GetVaultMarketAccountResponseIdentity | null): any {
	if (value == null) return value;
	return {
		'verified': value.verified,
		'status': value.status,
		'retry': value.retry,
	};
}
