export interface CreateLoyaltyProgramMemberOverrideRequest {
	tierId: string | null;
	reason?: string | null;
}
export function CreateLoyaltyProgramMemberOverrideRequestFromJSON(json: any): CreateLoyaltyProgramMemberOverrideRequest {
	return CreateLoyaltyProgramMemberOverrideRequestFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramMemberOverrideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberOverrideRequest {
	if (json == null) return json;
	return {
		'tierId': json['tierId'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateLoyaltyProgramMemberOverrideRequestToJSON(value?: CreateLoyaltyProgramMemberOverrideRequest | null): any {
	if (value == null) return value;
	return {
		'tierId': value.tierId,
		'reason': value.reason,
	};
}
