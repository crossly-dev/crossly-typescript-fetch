import { GetWorldExperiencePlaceStudioTreeResponseData, GetWorldExperiencePlaceStudioTreeResponseDataFromJSON, GetWorldExperiencePlaceStudioTreeResponseDataToJSON } from './GetWorldExperiencePlaceStudioTreeResponseData.ts';
export interface GetWorldExperiencePlaceStudioTreeResponse {
	data: GetWorldExperiencePlaceStudioTreeResponseData;
}
export function GetWorldExperiencePlaceStudioTreeResponseFromJSON(json: any): GetWorldExperiencePlaceStudioTreeResponse {
	return GetWorldExperiencePlaceStudioTreeResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioTreeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioTreeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioTreeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioTreeResponseToJSON(value?: GetWorldExperiencePlaceStudioTreeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioTreeResponseDataToJSON(value.data),
	};
}
