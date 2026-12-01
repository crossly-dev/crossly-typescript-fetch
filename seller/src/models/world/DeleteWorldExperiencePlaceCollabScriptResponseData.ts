export interface DeleteWorldExperiencePlaceCollabScriptResponseData {
	discarded: boolean;
}
export function DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON(json: any): DeleteWorldExperiencePlaceCollabScriptResponseData {
	return DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperiencePlaceCollabScriptResponseData {
	if (json == null) return json;
	return {
		'discarded': json['discarded'],
	};
}
export function DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON(value?: DeleteWorldExperiencePlaceCollabScriptResponseData | null): any {
	if (value == null) return value;
	return {
		'discarded': value.discarded,
	};
}
