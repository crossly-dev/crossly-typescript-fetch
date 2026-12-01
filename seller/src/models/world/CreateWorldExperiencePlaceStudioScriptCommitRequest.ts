export interface CreateWorldExperiencePlaceStudioScriptCommitRequest {
	path: string;
	source?: string;
	baseSource?: string;
}
export function CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitRequest {
	return CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioScriptCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitRequest {
	if (json == null) return json;
	return {
		'path': json['path'],
		'source': json['source'] ?? undefined,
		'baseSource': json['baseSource'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceStudioScriptCommitRequestToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitRequest | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'source': value.source,
		'baseSource': value.baseSource,
	};
}
