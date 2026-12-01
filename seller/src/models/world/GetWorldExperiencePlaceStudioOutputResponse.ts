import { GetWorldExperiencePlaceStudioOutputResponseData, GetWorldExperiencePlaceStudioOutputResponseDataFromJSON, GetWorldExperiencePlaceStudioOutputResponseDataToJSON } from './GetWorldExperiencePlaceStudioOutputResponseData.ts';
export interface GetWorldExperiencePlaceStudioOutputResponse {
	data: GetWorldExperiencePlaceStudioOutputResponseData;
}
export function GetWorldExperiencePlaceStudioOutputResponseFromJSON(json: any): GetWorldExperiencePlaceStudioOutputResponse {
	return GetWorldExperiencePlaceStudioOutputResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioOutputResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioOutputResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioOutputResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioOutputResponseToJSON(value?: GetWorldExperiencePlaceStudioOutputResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioOutputResponseDataToJSON(value.data),
	};
}
