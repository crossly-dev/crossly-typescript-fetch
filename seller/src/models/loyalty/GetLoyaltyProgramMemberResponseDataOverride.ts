export interface GetLoyaltyProgramMemberResponseDataOverride {
	tierId: string;
	reason?: string | null;
}
export function GetLoyaltyProgramMemberResponseDataOverrideFromJSON(json: any): GetLoyaltyProgramMemberResponseDataOverride {
	return GetLoyaltyProgramMemberResponseDataOverrideFromJSONTyped(json, false);
}
export function GetLoyaltyProgramMemberResponseDataOverrideFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataOverride {
	if (json == null) return json;
	return {
		'tierId': json['tierId'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetLoyaltyProgramMemberResponseDataOverrideToJSON(value?: GetLoyaltyProgramMemberResponseDataOverride | null): any {
	if (value == null) return value;
	return {
		'tierId': value.tierId,
		'reason': value.reason,
	};
}
