export interface CreateWorldExperiencePlaceCheckRequest {
	project: any | null;
}
export function CreateWorldExperiencePlaceCheckRequestFromJSON(json: any): CreateWorldExperiencePlaceCheckRequest {
	return CreateWorldExperiencePlaceCheckRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckRequest {
	if (json == null) return json;
	return {
		'project': json['project'],
	};
}
export function CreateWorldExperiencePlaceCheckRequestToJSON(value?: CreateWorldExperiencePlaceCheckRequest | null): any {
	if (value == null) return value;
	return {
		'project': value.project,
	};
}
