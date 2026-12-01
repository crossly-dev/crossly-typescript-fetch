export interface CreateWorldConventionMessageRequest {
	body: string;
	toUserId?: string | null;
}
export function CreateWorldConventionMessageRequestFromJSON(json: any): CreateWorldConventionMessageRequest {
	return CreateWorldConventionMessageRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionMessageRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
		'toUserId': json['toUserId'] ?? undefined,
	};
}
export function CreateWorldConventionMessageRequestToJSON(value?: CreateWorldConventionMessageRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'toUserId': value.toUserId,
	};
}
