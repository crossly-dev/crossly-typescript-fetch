import { GetAnalyticExperimentByIdResponseData, GetAnalyticExperimentByIdResponseDataFromJSON, GetAnalyticExperimentByIdResponseDataToJSON } from './GetAnalyticExperimentByIdResponseData.ts';
export interface GetAnalyticExperimentByIdResponse {
	data: GetAnalyticExperimentByIdResponseData;
}
export function GetAnalyticExperimentByIdResponseFromJSON(json: any): GetAnalyticExperimentByIdResponse {
	return GetAnalyticExperimentByIdResponseFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticExperimentByIdResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticExperimentByIdResponseToJSON(value?: GetAnalyticExperimentByIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticExperimentByIdResponseDataToJSON(value.data),
	};
}
