export interface CreateLoyaltyProgramMemberPointRequest {
	points: number;
}
export function CreateLoyaltyProgramMemberPointRequestFromJSON(json: any): CreateLoyaltyProgramMemberPointRequest {
	return CreateLoyaltyProgramMemberPointRequestFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramMemberPointRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberPointRequest {
	if (json == null) return json;
	return {
		'points': json['points'],
	};
}
export function CreateLoyaltyProgramMemberPointRequestToJSON(value?: CreateLoyaltyProgramMemberPointRequest | null): any {
	if (value == null) return value;
	return {
		'points': value.points,
	};
}
