export interface CreateWorldConventionMessageResponse {
	id: string;
	at: string;
}
export function CreateWorldConventionMessageResponseFromJSON(json: any): CreateWorldConventionMessageResponse {
	return CreateWorldConventionMessageResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionMessageResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
	};
}
export function CreateWorldConventionMessageResponseToJSON(value?: CreateWorldConventionMessageResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
	};
}
