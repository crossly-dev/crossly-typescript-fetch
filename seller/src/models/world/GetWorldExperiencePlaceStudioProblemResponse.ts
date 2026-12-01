import { GetWorldExperiencePlaceStudioProblemResponseData, GetWorldExperiencePlaceStudioProblemResponseDataFromJSON, GetWorldExperiencePlaceStudioProblemResponseDataToJSON } from './GetWorldExperiencePlaceStudioProblemResponseData.ts';
export interface GetWorldExperiencePlaceStudioProblemResponse {
	data: GetWorldExperiencePlaceStudioProblemResponseData;
}
export function GetWorldExperiencePlaceStudioProblemResponseFromJSON(json: any): GetWorldExperiencePlaceStudioProblemResponse {
	return GetWorldExperiencePlaceStudioProblemResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioProblemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioProblemResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioProblemResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioProblemResponseToJSON(value?: GetWorldExperiencePlaceStudioProblemResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioProblemResponseDataToJSON(value.data),
	};
}
