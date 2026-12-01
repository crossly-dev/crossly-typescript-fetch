import { GetWorldExperiencePlaceStudioScriptResponseData, GetWorldExperiencePlaceStudioScriptResponseDataFromJSON, GetWorldExperiencePlaceStudioScriptResponseDataToJSON } from './GetWorldExperiencePlaceStudioScriptResponseData.ts';
export interface GetWorldExperiencePlaceStudioScriptResponse {
	data: GetWorldExperiencePlaceStudioScriptResponseData;
}
export function GetWorldExperiencePlaceStudioScriptResponseFromJSON(json: any): GetWorldExperiencePlaceStudioScriptResponse {
	return GetWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioScriptResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioScriptResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioScriptResponseToJSON(value?: GetWorldExperiencePlaceStudioScriptResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioScriptResponseDataToJSON(value.data),
	};
}
