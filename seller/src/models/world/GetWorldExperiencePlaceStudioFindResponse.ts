import { GetWorldExperiencePlaceStudioFindResponseData, GetWorldExperiencePlaceStudioFindResponseDataFromJSON, GetWorldExperiencePlaceStudioFindResponseDataToJSON } from './GetWorldExperiencePlaceStudioFindResponseData.ts';
export interface GetWorldExperiencePlaceStudioFindResponse {
	data: GetWorldExperiencePlaceStudioFindResponseData;
}
export function GetWorldExperiencePlaceStudioFindResponseFromJSON(json: any): GetWorldExperiencePlaceStudioFindResponse {
	return GetWorldExperiencePlaceStudioFindResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioFindResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioFindResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioFindResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioFindResponseToJSON(value?: GetWorldExperiencePlaceStudioFindResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioFindResponseDataToJSON(value.data),
	};
}
