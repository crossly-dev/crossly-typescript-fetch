export interface CreateWorldPartyChatRequest {
	text: string;
}
export function CreateWorldPartyChatRequestFromJSON(json: any): CreateWorldPartyChatRequest {
	return CreateWorldPartyChatRequestFromJSONTyped(json, false);
}
export function CreateWorldPartyChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyChatRequest {
	if (json == null) return json;
	return {
		'text': json['text'],
	};
}
export function CreateWorldPartyChatRequestToJSON(value?: CreateWorldPartyChatRequest | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
	};
}
