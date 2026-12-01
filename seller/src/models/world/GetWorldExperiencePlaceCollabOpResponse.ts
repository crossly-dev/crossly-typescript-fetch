import { GetWorldExperiencePlaceCollabOpResponseData, GetWorldExperiencePlaceCollabOpResponseDataFromJSON, GetWorldExperiencePlaceCollabOpResponseDataToJSON } from './GetWorldExperiencePlaceCollabOpResponseData.ts';
export interface GetWorldExperiencePlaceCollabOpResponse {
	data: GetWorldExperiencePlaceCollabOpResponseData;
}
export function GetWorldExperiencePlaceCollabOpResponseFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponse {
	return GetWorldExperiencePlaceCollabOpResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceCollabOpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceCollabOpResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceCollabOpResponseToJSON(value?: GetWorldExperiencePlaceCollabOpResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceCollabOpResponseDataToJSON(value.data),
	};
}
