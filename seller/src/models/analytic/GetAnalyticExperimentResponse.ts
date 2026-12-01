import { GetAnalyticExperimentResponseData, GetAnalyticExperimentResponseDataFromJSON, GetAnalyticExperimentResponseDataToJSON } from './GetAnalyticExperimentResponseData.ts';
export interface GetAnalyticExperimentResponse {
	data: GetAnalyticExperimentResponseData;
}
export function GetAnalyticExperimentResponseFromJSON(json: any): GetAnalyticExperimentResponse {
	return GetAnalyticExperimentResponseFromJSONTyped(json, false);
}
export function GetAnalyticExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticExperimentResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticExperimentResponseToJSON(value?: GetAnalyticExperimentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticExperimentResponseDataToJSON(value.data),
	};
}
