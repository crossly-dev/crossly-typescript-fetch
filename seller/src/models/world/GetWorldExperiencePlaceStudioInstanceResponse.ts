import { GetWorldExperiencePlaceStudioInstanceResponseData, GetWorldExperiencePlaceStudioInstanceResponseDataFromJSON, GetWorldExperiencePlaceStudioInstanceResponseDataToJSON } from './GetWorldExperiencePlaceStudioInstanceResponseData.ts';
export interface GetWorldExperiencePlaceStudioInstanceResponse {
	data: GetWorldExperiencePlaceStudioInstanceResponseData;
}
export function GetWorldExperiencePlaceStudioInstanceResponseFromJSON(json: any): GetWorldExperiencePlaceStudioInstanceResponse {
	return GetWorldExperiencePlaceStudioInstanceResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioInstanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioInstanceResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioInstanceResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioInstanceResponseToJSON(value?: GetWorldExperiencePlaceStudioInstanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioInstanceResponseDataToJSON(value.data),
	};
}
