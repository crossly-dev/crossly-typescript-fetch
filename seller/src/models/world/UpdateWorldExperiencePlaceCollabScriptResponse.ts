import { ListWorldExperiencePlaceCollabScriptsItem, ListWorldExperiencePlaceCollabScriptsItemFromJSON, ListWorldExperiencePlaceCollabScriptsItemToJSON } from './ListWorldExperiencePlaceCollabScriptsItem.ts';
export interface UpdateWorldExperiencePlaceCollabScriptResponse {
	data: ListWorldExperiencePlaceCollabScriptsItem;
}
export function UpdateWorldExperiencePlaceCollabScriptResponseFromJSON(json: any): UpdateWorldExperiencePlaceCollabScriptResponse {
	return UpdateWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceCollabScriptResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperiencePlaceCollabScriptsItemFromJSON(json['data']),
	};
}
export function UpdateWorldExperiencePlaceCollabScriptResponseToJSON(value?: UpdateWorldExperiencePlaceCollabScriptResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperiencePlaceCollabScriptsItemToJSON(value.data),
	};
}
