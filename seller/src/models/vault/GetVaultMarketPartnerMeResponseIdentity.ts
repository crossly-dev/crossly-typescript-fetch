export interface GetVaultMarketPartnerMeResponseIdentity {
	verified: boolean;
	status?: string | null;
}
export function GetVaultMarketPartnerMeResponseIdentityFromJSON(json: any): GetVaultMarketPartnerMeResponseIdentity {
	return GetVaultMarketPartnerMeResponseIdentityFromJSONTyped(json, false);
}
export function GetVaultMarketPartnerMeResponseIdentityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponseIdentity {
	if (json == null) return json;
	return {
		'verified': json['verified'],
		'status': json['status'] ?? undefined,
	};
}
export function GetVaultMarketPartnerMeResponseIdentityToJSON(value?: GetVaultMarketPartnerMeResponseIdentity | null): any {
	if (value == null) return value;
	return {
		'verified': value.verified,
		'status': value.status,
	};
}
