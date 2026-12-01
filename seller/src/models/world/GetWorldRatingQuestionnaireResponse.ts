import { GetWorldRatingQuestionnaireResponseData, GetWorldRatingQuestionnaireResponseDataFromJSON, GetWorldRatingQuestionnaireResponseDataToJSON } from './GetWorldRatingQuestionnaireResponseData.ts';
export interface GetWorldRatingQuestionnaireResponse {
	data: GetWorldRatingQuestionnaireResponseData;
}
export function GetWorldRatingQuestionnaireResponseFromJSON(json: any): GetWorldRatingQuestionnaireResponse {
	return GetWorldRatingQuestionnaireResponseFromJSONTyped(json, false);
}
export function GetWorldRatingQuestionnaireResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponse {
	if (json == null) return json;
	return {
		'data': GetWorldRatingQuestionnaireResponseDataFromJSON(json['data']),
	};
}
export function GetWorldRatingQuestionnaireResponseToJSON(value?: GetWorldRatingQuestionnaireResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldRatingQuestionnaireResponseDataToJSON(value.data),
	};
}
