import { DeleteWorldExperiencePlaceCollabScriptResponseData, DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON, DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON } from './DeleteWorldExperiencePlaceCollabScriptResponseData.ts';
export interface DeleteWorldExperiencePlaceCollabScriptResponse {
	data: DeleteWorldExperiencePlaceCollabScriptResponseData;
}
export function DeleteWorldExperiencePlaceCollabScriptResponseFromJSON(json: any): DeleteWorldExperiencePlaceCollabScriptResponse {
	return DeleteWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json, false);
}
export function DeleteWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperiencePlaceCollabScriptResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldExperiencePlaceCollabScriptResponseToJSON(value?: DeleteWorldExperiencePlaceCollabScriptResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON(value.data),
	};
}
