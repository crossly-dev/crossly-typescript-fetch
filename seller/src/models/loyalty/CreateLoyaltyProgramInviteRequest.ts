export interface CreateLoyaltyProgramInviteRequest {
	buyerUserIds: Array<string>;
}
export function CreateLoyaltyProgramInviteRequestFromJSON(json: any): CreateLoyaltyProgramInviteRequest {
	return CreateLoyaltyProgramInviteRequestFromJSONTyped(json, false);
}
export function CreateLoyaltyProgramInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramInviteRequest {
	if (json == null) return json;
	return {
		'buyerUserIds': json['buyerUserIds'],
	};
}
export function CreateLoyaltyProgramInviteRequestToJSON(value?: CreateLoyaltyProgramInviteRequest | null): any {
	if (value == null) return value;
	return {
		'buyerUserIds': value.buyerUserIds,
	};
}
