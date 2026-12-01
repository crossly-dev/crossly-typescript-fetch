export interface GetLoyaltyProgramMemberResponseDataNext {
	id: string;
	name: string;
	toNext?: number | null;
}
export function GetLoyaltyProgramMemberResponseDataNextFromJSON(json: any): GetLoyaltyProgramMemberResponseDataNext {
	return GetLoyaltyProgramMemberResponseDataNextFromJSONTyped(json, false);
}
export function GetLoyaltyProgramMemberResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataNext {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'toNext': json['toNext'] ?? undefined,
	};
}
export function GetLoyaltyProgramMemberResponseDataNextToJSON(value?: GetLoyaltyProgramMemberResponseDataNext | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'toNext': value.toNext,
	};
}
