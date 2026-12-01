import { AnalyticExperimentResponseData, AnalyticExperimentResponseDataFromJSON, AnalyticExperimentResponseDataToJSON } from './AnalyticExperimentResponseData.ts';
export interface AnalyticExperimentResponse {
	data: AnalyticExperimentResponseData;
}
export function AnalyticExperimentResponseFromJSON(json: any): AnalyticExperimentResponse {
	return AnalyticExperimentResponseFromJSONTyped(json, false);
}
export function AnalyticExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponse {
	if (json == null) return json;
	return {
		'data': AnalyticExperimentResponseDataFromJSON(json['data']),
	};
}
export function AnalyticExperimentResponseToJSON(value?: AnalyticExperimentResponse | null): any {
	if (value == null) return value;
	return {
		'data': AnalyticExperimentResponseDataToJSON(value.data),
	};
}
