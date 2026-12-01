export interface CreateWorldConventionAcceptRequest {
	username?: string;
}
export function CreateWorldConventionAcceptRequestFromJSON(json: any): CreateWorldConventionAcceptRequest {
	return CreateWorldConventionAcceptRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptRequest {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
	};
}
export function CreateWorldConventionAcceptRequestToJSON(value?: CreateWorldConventionAcceptRequest | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
	};
}
