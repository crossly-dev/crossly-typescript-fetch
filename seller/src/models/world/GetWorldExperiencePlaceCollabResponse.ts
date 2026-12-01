import { GetWorldExperiencePlaceCollabResponseData, GetWorldExperiencePlaceCollabResponseDataFromJSON, GetWorldExperiencePlaceCollabResponseDataToJSON } from './GetWorldExperiencePlaceCollabResponseData.ts';
export interface GetWorldExperiencePlaceCollabResponse {
	data: GetWorldExperiencePlaceCollabResponseData;
}
export function GetWorldExperiencePlaceCollabResponseFromJSON(json: any): GetWorldExperiencePlaceCollabResponse {
	return GetWorldExperiencePlaceCollabResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceCollabResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceCollabResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceCollabResponseToJSON(value?: GetWorldExperiencePlaceCollabResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceCollabResponseDataToJSON(value.data),
	};
}
