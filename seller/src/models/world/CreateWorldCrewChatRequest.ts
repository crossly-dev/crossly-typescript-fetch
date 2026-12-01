export interface CreateWorldCrewChatRequest {
	text: string;
}
export function CreateWorldCrewChatRequestFromJSON(json: any): CreateWorldCrewChatRequest {
	return CreateWorldCrewChatRequestFromJSONTyped(json, false);
}
export function CreateWorldCrewChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewChatRequest {
	if (json == null) return json;
	return {
		'text': json['text'],
	};
}
export function CreateWorldCrewChatRequestToJSON(value?: CreateWorldCrewChatRequest | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
	};
}
