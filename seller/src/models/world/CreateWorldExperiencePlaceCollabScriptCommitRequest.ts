export interface CreateWorldExperiencePlaceCollabScriptCommitRequest {
	source?: string;
	baseSource?: string;
}
export function CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSON(json: any): CreateWorldExperiencePlaceCollabScriptCommitRequest {
	return CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCollabScriptCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabScriptCommitRequest {
	if (json == null) return json;
	return {
		'source': json['source'] ?? undefined,
		'baseSource': json['baseSource'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceCollabScriptCommitRequestToJSON(value?: CreateWorldExperiencePlaceCollabScriptCommitRequest | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'baseSource': value.baseSource,
	};
}
