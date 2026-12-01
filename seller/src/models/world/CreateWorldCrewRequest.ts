export interface CreateWorldCrewRequest {
	name: string;
	tag: string;
}
export function CreateWorldCrewRequestFromJSON(json: any): CreateWorldCrewRequest {
	return CreateWorldCrewRequestFromJSONTyped(json, false);
}
export function CreateWorldCrewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'tag': json['tag'],
	};
}
export function CreateWorldCrewRequestToJSON(value?: CreateWorldCrewRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'tag': value.tag,
	};
}
