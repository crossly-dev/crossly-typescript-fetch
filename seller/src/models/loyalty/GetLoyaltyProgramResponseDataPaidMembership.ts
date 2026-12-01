export interface GetLoyaltyProgramResponseDataPaidMembership {
	enabled: boolean;
	monthlyCents?: number | null;
}
export function GetLoyaltyProgramResponseDataPaidMembershipFromJSON(json: any): GetLoyaltyProgramResponseDataPaidMembership {
	return GetLoyaltyProgramResponseDataPaidMembershipFromJSONTyped(json, false);
}
export function GetLoyaltyProgramResponseDataPaidMembershipFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseDataPaidMembership {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'monthlyCents': json['monthlyCents'] ?? undefined,
	};
}
export function GetLoyaltyProgramResponseDataPaidMembershipToJSON(value?: GetLoyaltyProgramResponseDataPaidMembership | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'monthlyCents': value.monthlyCents,
	};
}
