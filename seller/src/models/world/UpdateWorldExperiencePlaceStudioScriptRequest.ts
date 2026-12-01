export interface UpdateWorldExperiencePlaceStudioScriptRequest {
	path: string;
	source: string;
}
export function UpdateWorldExperiencePlaceStudioScriptRequestFromJSON(json: any): UpdateWorldExperiencePlaceStudioScriptRequest {
	return UpdateWorldExperiencePlaceStudioScriptRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceStudioScriptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceStudioScriptRequest {
	if (json == null) return json;
	return {
		'path': json['path'],
		'source': json['source'],
	};
}
export function UpdateWorldExperiencePlaceStudioScriptRequestToJSON(value?: UpdateWorldExperiencePlaceStudioScriptRequest | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'source': value.source,
	};
}
