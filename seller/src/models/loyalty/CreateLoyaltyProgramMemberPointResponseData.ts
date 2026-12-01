export interface CreateLoyaltyProgramMemberPointResponseData {
	awarded: boolean;
	clubId: string;
	memberId: string;
	points: number;
	balance: number;
}
export function CreateLoyaltyProgramMemberPointResponseDataFromJSON(json: any): CreateLoyaltyProgramMemberPointResponseData {
	return CreateLoyaltyProgramMemberPointResponseDataFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramMemberPointResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberPointResponseData {
	if (json == null) return json;
	return {
		'awarded': json['awarded'],
		'clubId': json['clubId'],
		'memberId': json['memberId'],
		'points': json['points'],
		'balance': json['balance'],
	};
}
export function CreateLoyaltyProgramMemberPointResponseDataToJSON(value?: CreateLoyaltyProgramMemberPointResponseData | null): any {
	if (value == null) return value;
	return {
		'awarded': value.awarded,
		'clubId': value.clubId,
		'memberId': value.memberId,
		'points': value.points,
		'balance': value.balance,
	};
}
