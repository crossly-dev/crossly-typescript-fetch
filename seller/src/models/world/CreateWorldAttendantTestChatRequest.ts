export interface CreateWorldAttendantTestChatRequest {
	message: string;
	sceneId?: string | null;
}
export function CreateWorldAttendantTestChatRequestFromJSON(json: any): CreateWorldAttendantTestChatRequest {
	return CreateWorldAttendantTestChatRequestFromJSONTyped(json, false);
}
export function CreateWorldAttendantTestChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatRequest {
	if (json == null) return json;
	return {
		'message': json['message'],
		'sceneId': json['sceneId'] ?? undefined,
	};
}
export function CreateWorldAttendantTestChatRequestToJSON(value?: CreateWorldAttendantTestChatRequest | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'sceneId': value.sceneId,
	};
}
