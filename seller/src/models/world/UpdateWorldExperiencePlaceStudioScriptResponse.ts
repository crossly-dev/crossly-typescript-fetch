import { UpdateWorldExperiencePlaceStudioScriptResponseData, UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSON, UpdateWorldExperiencePlaceStudioScriptResponseDataToJSON } from './UpdateWorldExperiencePlaceStudioScriptResponseData.ts';
export interface UpdateWorldExperiencePlaceStudioScriptResponse {
	data: UpdateWorldExperiencePlaceStudioScriptResponseData;
}
export function UpdateWorldExperiencePlaceStudioScriptResponseFromJSON(json: any): UpdateWorldExperiencePlaceStudioScriptResponse {
	return UpdateWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceStudioScriptResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperiencePlaceStudioScriptResponseToJSON(value?: UpdateWorldExperiencePlaceStudioScriptResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperiencePlaceStudioScriptResponseDataToJSON(value.data),
	};
}
