export interface CreateWorldExperienceDropTableRequest {
	name: string;
	entries: Array<{ [key: string]: any; }>;
}
export function CreateWorldExperienceDropTableRequestFromJSON(json: any): CreateWorldExperienceDropTableRequest {
	return CreateWorldExperienceDropTableRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceDropTableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDropTableRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'entries': json['entries'],
	};
}
export function CreateWorldExperienceDropTableRequestToJSON(value?: CreateWorldExperienceDropTableRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'entries': value.entries,
	};
}
