export interface CreateWorldAttendantTestChatResponseDataTokens {
	_in: number;
	out: number;
}
export function CreateWorldAttendantTestChatResponseDataTokensFromJSON(json: any): CreateWorldAttendantTestChatResponseDataTokens {
	return CreateWorldAttendantTestChatResponseDataTokensFromJSONTyped(json, false);
}
export function CreateWorldAttendantTestChatResponseDataTokensFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseDataTokens {
	if (json == null) return json;
	return {
		'_in': json['in'],
		'out': json['out'],
	};
}
export function CreateWorldAttendantTestChatResponseDataTokensToJSON(value?: CreateWorldAttendantTestChatResponseDataTokens | null): any {
	if (value == null) return value;
	return {
		'in': value._in,
		'out': value.out,
	};
}
