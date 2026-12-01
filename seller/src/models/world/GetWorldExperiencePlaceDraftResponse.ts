import { GetWorldExperiencePlaceDraftResponseData, GetWorldExperiencePlaceDraftResponseDataFromJSON, GetWorldExperiencePlaceDraftResponseDataToJSON } from './GetWorldExperiencePlaceDraftResponseData.ts';
export interface GetWorldExperiencePlaceDraftResponse {
	data: GetWorldExperiencePlaceDraftResponseData;
}
export function GetWorldExperiencePlaceDraftResponseFromJSON(json: any): GetWorldExperiencePlaceDraftResponse {
	return GetWorldExperiencePlaceDraftResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceDraftResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceDraftResponseToJSON(value?: GetWorldExperiencePlaceDraftResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceDraftResponseDataToJSON(value.data),
	};
}
