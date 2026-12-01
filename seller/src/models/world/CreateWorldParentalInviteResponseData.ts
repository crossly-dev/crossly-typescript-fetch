export interface CreateWorldParentalInviteResponseData {
	code: string;
	expiresAt: string;
	acceptPath: string;
}
export function CreateWorldParentalInviteResponseDataFromJSON(json: any): CreateWorldParentalInviteResponseData {
	return CreateWorldParentalInviteResponseDataFromJSONTyped(json, false);
}
export function CreateWorldParentalInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalInviteResponseData {
	if (json == null) return json;
	return {
		'code': json['code'],
		'expiresAt': json['expiresAt'],
		'acceptPath': json['acceptPath'],
	};
}
export function CreateWorldParentalInviteResponseDataToJSON(value?: CreateWorldParentalInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'expiresAt': value.expiresAt,
		'acceptPath': value.acceptPath,
	};
}
